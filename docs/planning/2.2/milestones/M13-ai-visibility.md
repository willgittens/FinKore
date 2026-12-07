# FK22-M13 — AI Visibility Benchmark

**Status:** T001/T002 are complete. On 2026-12-06 the maintainer accepted the supplied material only as a private qualitative diagnosis and explicitly waived the quantitative baseline before this delivery. T003/T006 are deferred Extended work; T004/T005 are excluded from this candidate, not completed. No quantitative baseline/rates or matched improvement is claimed; protocol 1.0.0 remains unchanged.

## 1. Milestone identifier and title

`FK22-M13` — AI Visibility Benchmark. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Define a reproducible observational benchmark and capture its initial sample before any significant discovery changes become public.

## 3. Current-state evidence

M05 metric definitions/public snapshots and M09 evaluation windows exist, but no unbranded AI visibility query set, observation schema or initial provider results were found. Existing Home prompts explicitly mention FinKore and cannot measure spontaneous discovery.

## 4. Problem statement

Visibility claims currently have no baseline. Provider products, search grounding, locale and repeated sessions differ; measuring one API cannot stand for a consumer product.

## 5. Scope

Nine primary questions, two separate diagnostics, provider/access decisions, 36-response core baseline target, human scoring, repeat comparative sample and optional dashboard.

## 6. Explicit non-goals

No fabricated baseline, ranking target, unrestricted platform automation, API-to-product equivalence, full response retention by default, financial validation or automatic subscriptions.

## 7. Dependencies

`FK22-M01-T001`, `FK22-M01-T002`, `FK22-M01-T004`, `FK22-M01-T005`, `FK22-M02-T006`, `FK22-M14-T006`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Branded query contamination; selective reporting; non-independent sessions; provider changes, small samples, indexing delay and unavailable subscriptions; privacy/terms violations.

## 9. Implementation strategy and execution boundaries

Execute early: method/data/access → initial observation → human review before M02 host changes or M14 deploy. Run matched comparison after verified delivery and indexing window; no fixed positive improvement required.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M13-T001

- [x] **Define benchmark methodology and metric denominators**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M01-T001, FK22-M01-T004

**Description:** Turn `METRICS-AND-BASELINE.md` into the versioned future measurement procedure without creating observations.

**Motivation:** Without fixed scoring and missingness rules the before/after comparison is uninterpretable.

**Current implementation evidence:** Current M05 metrics describe repository evidence, not AI discovery; M09 recognizes external visibility/traffic as unavailable/unmeasured.

**Expected implementation:** Freeze cohort, query version, product/mode/language/region/session conditions and rubric below; separate API cohorts and explicit-brand diagnostics. Define all requested metrics including eligible denominators, citation correctness and unsupported description claims.

**Affected files/directories:** Existing institutional metrics/relaunch guidance for enduring method; proposed future `docs/institutional/metrics/ai-visibility/` source dataset, outside `learn/` until public-selection approval.

**Acceptance criteria:** All eleven requested metric families have reproducible units/denominators; unavailable is not zero; no aggregate authority score or causality claim; repetitions and provider changes are recorded.

**Verification:** Human review of worked scoring examples; future schema/calculation fixtures including zero denominator, missing response and diagnostic exclusion.

**Expected deliverables:** Versioned benchmark method and rubric.

### FK22-M13-T002

- [x] **Prepare versioned queries and an observation schema**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M13-T001

**Description:** Use the initial query file in this plan to establish stable primary/diagnostic IDs and a future schema with strict missingness.

**Motivation:** Machine-readable inputs support repeatable execution and prevent changed prompts from masquerading as comparable observations.

**Current implementation evidence:** `benchmark-queries.json` is a planning input only; no provider results are present. Existing Home prompts belong to a different experiment.

**Expected implementation:** Freeze nine unbranded primary questions spanning all nine categories and two branded diagnostics. Implement future results schema with fields listed below; store individual observations before aggregation and preserve query/product version changes.

**Affected files/directories:** Current planning `benchmark-queries.json` read-only baseline; future approved institutional metrics dataset/schema/fixtures.

**Acceptance criteria:** No primary query contains FinKore; each category represented; every result carries actual conditions/evidence reference/status; diagnostics are mechanically excluded from primary metrics; schema rejects invented unknown-as-zero values.

**Verification:** `python3 docs/planning/2.2/verify-plan.py` now; future schema tests and deterministic aggregation fixtures during execution.

**Expected deliverables:** Versioned input dataset and observation-schema implementation.

### FK22-M13-T003

- [ ] **Confirm permitted provider access, cost and retention**

**Tier:** Extended
**Priority:** P2
**Complexity:** S  
**Owner:** MAINTAINER  
**Status:** deferred
**Dependencies:** FK22-M13-T001, FK22-M01-T005

**Description:** Choose at least two actually available consumer search products for the initial cohort, or explicitly approve a smaller labeled feasibility sample before any deploy.

**Motivation:** Public documentation describes availability but does not demonstrate this maintainer’s accounts, limits or regional access.

**Current implementation evidence:** Official ChatGPT Search, Google AI Mode, Gemini grounding and Perplexity crawler docs were consulted; no logged-in benchmark session or subscription was used.

**Expected implementation:** Confirm ChatGPT Search, AI Mode, Gemini app/API, Perplexity and consumer Copilot separately; record product/mode, region, account/terms, quotas and cost cap. Prefer existing access and manual sessions; default to no new spending. Approve minimal response evidence retention and private/public distinction.

**Affected files/directories:** `EXTERNAL-ACTIONS.md`, D006; private provider interfaces/account records kept outside repository.

**Acceptance criteria:** Provider matrix states docs-known/access-confirmed/unavailable distinctly; no bypass of authentication/rate limits/terms; API pilot never fills a consumer-product cell; approved sample size fixed before observation.

**Verification:** Actual account/UI eligibility and current official terms check; no automatic sign-in or service purchase.

**Expected deliverables:** Permitted provider cohort, budget and retention decision.

### FK22-M13-T004

- [ ] **Capture the actual pre-change baseline**

**Tier:** Extended
**Priority:** P2
**Complexity:** L  
**Owner:** HYBRID  
**Status:** excluded
**Dependencies:** FK22-M13-T002, FK22-M13-T003, FK22-M01-T002

**Description:** Run approved unbranded queries in fresh independent sessions before host/crawler or content changes become public.

**Motivation:** Baseline cannot be reconstructed honestly after discovery improvements are deployed.

**Current implementation evidence:** Private operator material has been received and compared with current project sources. The maintainer confirmed batch submission in new incognito chats and automatic translation when present. A batch's answer sections are not separate fresh-session observations. Exact mode/model/time/source-link records and prospective cohort freeze are not supplied. Findings remain private and exploratory; no protocol-conforming rates, human scores or acceptance are inferred. The maintainer subsequently accepted only a private qualitative diagnosis and waived this prerequisite; T004 is excluded from this candidate, without a measured baseline or public result selection.

**Expected implementation:** Target nine questions × two consumer products × two fresh sessions = 36 primary responses, plus two diagnostics per product kept separate. Record website/tag state, date, locale/mode, order, limitations and failures. Split collection/review over available human blocks; no context that primes FinKore.

**Affected files/directories:** Future private/minimal institutional metrics observation records, original permitted evidence references; no public dashboard by default.

**Acceptance criteria:** Baseline observations precede any significant public change; all scheduled attempts are accounted for; unavailable/error rows retained; diagnostics excluded; raw restricted content and personal data not committed.

**Verification:** Human operator verifies fresh-session conditions and actual search mode, checks citations, records timestamps/product state; compare timeline with any deployment/host changes.

**Expected deliverables:** Actual source-backed initial baseline, with explicit sample limitations.

### FK22-M13-T005

- [ ] **Review and freeze the baseline summary**

**Tier:** Extended
**Priority:** P2
**Complexity:** M  
**Owner:** HYBRID  
**Status:** excluded
**Dependencies:** FK22-M13-T004

**Description:** Human-review source correctness and descriptions, reconcile missingness and freeze the pre-change summary before release preparation.

**Motivation:** Automatic graders can misclassify mentions, citations and incorrect claims.

**Current implementation evidence:** No observation rates exist until T004; current content metrics and GitHub release data cannot substitute.

**Expected implementation:** Use the rubric with one human scoring pass on every response and a second pass on ambiguous/high-risk classifications; retain dispute reasons. Generate provider/topic counts and rates; do not combine dependent repetitions into an independence claim. Record diagnostic results separately.

**Affected files/directories:** Future benchmark results/summary in existing metrics/relaunch architecture, subject to public-selection/privacy approval.

**Acceptance criteria:** All rates reconstruct from recorded eligible observations; errors/unavailable attempts reported separately; any zero-denominator rate is null; results identify date/product/query versions and do not claim population prevalence.

**Verification:** Recalculate from individual records; compare human labels/source URLs; validate diagnostic exclusion and sample denominators.

**Expected deliverables:** Frozen reviewed baseline and release-before-change evidence.

### FK22-M13-T006

- [ ] **Repeat matched observations after indexing and report limits**

**Tier:** Extended
**Priority:** P2
**Complexity:** L  
**Owner:** HYBRID  
**Status:** deferred
**Dependencies:** FK22-M13-T005, FK22-M14-T006

**Description:** Run a matched post-delivery sample and compare it with baseline without demanding positive visibility growth.

**Motivation:** Indexing delays and provider variability prevent a meaningful immediate-after-deploy ranking claim.

**Current implementation evidence:** M09 already uses event-relative monitoring; no actual 2.2 deployment or post-indexing results exist.

**Expected implementation:** At approximately T0+28 days inspect coverage; if indexing is immature, label exploratory and repeat around +56 days or later justified window. Match query/product/mode/language/region/session design; report product changes, unavailable pairs, counts, differences and source correctness. MAINTAINER owns observations; Codex may aggregate approved data.

**Affected files/directories:** Future benchmark observations and permitted summary; enduring metrics/relaunch guidance.

**Acceptance criteria:** Comparison preserves baseline and matched cohort, distinguishes crawl/index observation from answer variability, includes incorrect-claim outcomes and limitations; no guarantee or causal proof. Task is post-release follow-up, not a pre-tag gate.

**Verification:** Same schema, rubric and human citation review as baseline; inspect actual Search Console/Bing coverage only with credentials.

**Expected deliverables:** Post-delivery comparative observation or honest unavailable/deferred operational outcome; no scheduled automation created now.

### FK22-M13-T007

- [ ] **Add a small visibility report or dashboard only if useful**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** M  
**Owner:** CODEX  
**Status:** optional  
**Dependencies:** FK22-M13-T005, FK22-M02-T006

**Description:** Assess whether a generated static summary is enough before building a dedicated dashboard.

**Motivation:** A dashboard can imply trend precision that a small observational sample cannot support.

**Current implementation evidence:** M05 already has public metric definitions/snapshots and one historical baseline; current visibility results are absent.

**Expected implementation:** If approved, generate a static table from approved records with provider/topic/version/window/sample size, nulls and limitations; link source evidence only if reuse is permitted. Never combine with financial validity metrics or imply aggregate authority.

**Affected files/directories:** Existing metrics layer and optional approved website public projection.

**Acceptance criteria:** No public exposure of restricted response content; before/after pairs and changed cohorts visible; incomplete samples do not produce false zero/growth charts.

**Verification:** Metrics schema/aggregation tests, public-selection checks and `npm run verify` when rendered.

**Expected deliverables:** Optional minimal visibility reporting surface.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Baseline has actual observations or explicitly unavailable conditions, fixed query/method versions and complete context; diagnostics excluded from spontaneous rates; all numerical rates expose denominators; final comparison reports variability and limitations.

## 13. Verification procedure

Planning validator checks the query set now; future methodology/schema tests validate missingness, denominators, provider separation and diagnostics exclusion; actual output citations verified by humans.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M13-T001, FK22-M13-T002. The accepted current-delivery waiver excludes T004/T005 and defers T003/T006 to separately selected Extended work. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Maintainer approves D006 provider/sample/cost/retention/access and privacy. No purchase/account/benchmark execution authorized by this planning package itself.

## 16. Deferred work

Paid multi-provider APIs, large multilingual cohorts and automatic visibility dashboard.

Non-mandatory task IDs: FK22-M13-T007. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**L** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Provider and access investigation

The matrix below is the planning observation, not an actual benchmark capability claim. No provider session has been run. Documentation was consulted on 2026-12-01 and must be checked again for region/account/product changes.

The maintainer subsequently authorized collection for approval. The resulting
[preliminary discovery review](../METRICS-AND-BASELINE.md#discovery-review-2026-12-01)
contains actual web searches/public HTTP observations and a provider-surface access
check. No two-consumer-product execution path was established and no consumer
conversation was submitted. T003–T005 remain incomplete; these web returns do not
replace their required baseline or prospective cohort choice.

| Environment | Verified at planning time | Permitted execution path to confirm | Owner / blocker |
| --- | --- | --- | --- |
| ChatGPT with Search | Official help documents a search product and limits | Manual fresh consumer sessions with actual search mode visible; no account or automation assumptions | MAINTAINER confirms account/workspace availability. |
| Google AI Mode | Official help documents the product and changing settings/availability | Eligible consumer UI; record actual region/language/account state | MAINTAINER checks access and terms. |
| Gemini app with search | Consumer access/grounding mode not observed | Confirm actual app grounding and citations; do not substitute API results | MAINTAINER checks account/mode. |
| Gemini API + Search grounding | Official API documentation describes grounding | Optional separately labeled API cohort with authorized key/budget | External billing/key and API terms; not consumer equivalence. |
| Perplexity consumer search | Operator crawler docs consulted; no consumer session tested | Confirm currently permitted manual UI access and evidence retention; paid/API options not assumed | MAINTAINER confirms limits/account/terms. |
| Microsoft Copilot consumer | No consumer availability verified; generic support route redirected to Microsoft 365 material | Find current consumer-product documentation and eligible search/citation mode before sampling | Additional investigation; never count a Microsoft 365 session as consumer Copilot. |
| Other products | Not investigated | Add only through an explicitly versioned cohort change | Optional, not a coverage promise. |

Primary references: [ChatGPT Search](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt), [Google AI Mode](https://support.google.com/websearch/answer/16011537), [Gemini API grounding](https://ai.google.dev/gemini-api/docs/google-search), [Perplexity operator documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). Provider existence/documentation is not evidence that the current account has usable access. No rate-limit, authentication or terms workaround is permitted.

## Observation schema requirements

Future schema fields: observation ID; query ID/text/version and category; primary/diagnostic flag; attempt number; observed UTC timestamp and local date/timezone; response status (observed, unavailable, error, not-run); language; region or unknown; provider; exact consumer product or API cohort; visible model label or unknown; search mode and evidence; account/session conditions with no personal account identifiers; fresh-session flag; randomized/fixed order metadata; deployed candidate/version observation; prompt/context alterations; evidence reference with retention/reuse permission; source URLs and resolved target observations; FinKore mention/recommendation/citation flags; description accuracy/relevance labels; incorrect claims and source-correctness annotations; human reviewer and rubric version; ambiguity/disposition. Unknown metrics on unavailable responses are null. Do not store full copyrighted/restricted response bodies by default; retain minimal factual annotations or authorized private evidence references. Public projection is explicit and separate.

Repository placement decision: keep method and canonical input/results under the existing institutional metrics responsibility, for example `docs/institutional/metrics/ai-visibility/`, with the M09 operational timeline linking it. This is a proposed subdirectory, not created during planning. Financial/qualitative evidence records remain in their original collections. Visibility calculations are domain-neutral and optional relative to Core verification; no provider call or secret enters CI. Public summaries, if ever selected, consume the existing M05 projection workflow after reviewed definitions and permissions; do not hand-edit `learn/data/metrics.json` or invent a trend from one observation window. A dashboard is Extended; a reproducible table is sufficient. Initial data must exist before significant public changes, while post-delivery comparison follows actual T0 and indexing observations.

## Execution handoff — 2026-12-01

T001/T002 are complete: the existing metrics owner now has versioned method,
queries, strict observation schema and a read-only optional calculator under
[AI visibility](../../../institutional/metrics/ai-visibility/README.md). All nine
primary and two diagnostic identities/text remain unchanged from the planning
input. The durable tool/tests have no planning-file dependency. Eleven metric
families have explicit units/denominators/missingness; unavailable search-console
and referral data remain null. Primary, diagnostic, consumer and API scopes stay
separate. No aggregate authority score or financial validation is introduced.

The maintainer explicitly answered “Aprovar o protocolo proposto” to the concrete
1.0.0 method, worked rubric examples, 36+4 target, new manual sessions, zero new
spending and minimal private retention without full response copies. The existing
[institutional receipt](../../../institutional/decision-log.md#ai-visibility-protocol-approval)
binds the actual prepared method source files. This is bounded protocol/sample/
privacy acceptance, not actual product access, prospective exact cohort approval,
real response scoring, a frozen baseline or public-result permission.

The observation schema records actual times, UTC/local-date/timezone, product/mode/
model/region/settings, deployed-state reference, exact query/order/repetition, fresh
opaque session, prompt alterations, reasons, private evidence/retention, human
review/rubric, claim/citation labels, support/access and second-pass disposition.
Empty pseudo-baselines and raw response bodies are rejected. The schedule accounts
for all 36 primary/four diagnostic slots; partial/unreviewed/altered/unavailable/
error/not-run outcomes remain explicit. Zero denominator produces null. Cohort and
frozen dataset fingerprints detect context/data changes without granting approval.
Material falsehoods require a second review pass; same-person rechecks cannot claim
independence. Citations, known contradiction and unsupported claims remain distinct.

Read-only tool discovery found no connected Codex document sessions and no permitted
consumer-session execution tool. Official Search/AI Mode/Copilot documentation was
checked; documentation is not actual account eligibility. Gemini consumer grounding
and Perplexity manual account/retention conditions remain unconfirmed; a failed
help URL is not a consumer response or evidence that the user cannot access the
service. No personal browser profile, credentials, login automation or API proxy
was used. The existing preliminary web-search sample remains diagnostic only.

T003 is `awaiting_human`: the earlier explicit access question remains pending.
The maintainer must identify actually usable consumer products/modes, region,
settings/quota and operator conditions before the exact cohort can be frozen.
T004 is `blocked_external` on that unestablished permitted consumer path and T003;
this status is not a failed provider attempt or scored unavailable response.
No actual baseline observations or result JSON were created. T005 is still planned
until real data and human review exist; T006 remains post-delivery work, and the
optional dashboard T007 remains unselected. M02-T005's pre-change dependency has
not been waived or completed. No positive visibility outcome gates release.

Ten separate optional synthetic tests passed: frozen input identity/schedule,
missing-versus-measured zero, diagnostic exclusion, per-product/conditional
denominators, inaccessible/unsupported evidence, context contamination and session
reuse, raw/empty data rejection, API separation, human review/second-pass/freeze
requirements, receipt freshness and domain/origin deduplication. These are in-memory
fixtures, not human/provider observations. They run outside Core verification; no
provider dataset, credential, service call, dashboard or public projection enters CI.

No CoreDoc obligation, normative requirement, conformance case, portable error,
stable financial identifier or Agentic semantics changed. Public Learn artifacts,
editorial records, M05 values/source baseline and the original planning queries
remain unchanged. No provider query, account, purchase, response extraction, public
result, tag, release, deploy, hosting or crawler policy change occurred. No
financial execution or independent specialist validation is claimed.

Final local checks passed: supported Node 24.15.0, `npm ci --no-audit`, the complete
`npm run verify` with 224 maintenance-tool tests and zero failures, plus ten
separate optional visibility tests. The first architecture check rejected the
new utility's missing literal developer-tool identification; its purpose comment
was corrected without changing the boundary check, and the complete rerun passed.
Method/schema, planning, documentation links, whitespace, editorial source/permission,
metrics and website-content checks passed. No dependency/package or lockfile change
required a new network vulnerability assessment.

All 173 snapshotted public/query/registry files remain byte-identical. Public M05
source baseline is `66b38b7808e9` with all 64 indicators unchanged. There are still
106 HTML routes, 254 search records and 22 PUB records/20 public selections. Those
counts are repository metadata, not AI discovery observations. No ordinary command
ran a provider or created a baseline. Actual stable-tree publication remains a
separate later gate. M13 remains incomplete solely for the outstanding actual
access/cohort, baseline collection/review and post-delivery comparison work.

## Current delivery waiver disposition — 2026-12-06

The enduring receipt is [the bounded maintainer decision](../../../institutional/decision-log.md#website-ai-baseline-waiver).
This supersedes earlier mandatory pre-change-baseline statements for this delivery.
T003/T006 move to Extended/P2/deferred; T004/T005 move to Extended/P2/excluded from
this candidate. Their original task identities/design remain for history, without
marking collection/review complete. A later selected study needs a prospective
cohort and honest new time boundary; this waived pre-change state cannot be
reconstructed after delivery. Private records and candidate judgments stay outside
the repository; public reuse remains unauthorized. Method/query/schema/calculator
and exact protocol approval hashes are unchanged. M02-T005 and M14-T004 no longer
depend on T005; hosting, financial/security/source and exact release gates remain.
