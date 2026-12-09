# FinKore 2.2.1 — Architectural Positioning: active working plan

**Prepared:** 2026-12-09 (Europe/Berlin).
**Status:** M00–M11 and local M12 preparation complete on 2026-12-09; disposable publication gate passed. Preserve this history, remove the temporary plan, then repeat verification/publication checks on the actual final tree before the M13 response.
**Scope:** Editorial and architectural explanation; no financial behavior change.
**Authority:** The maintainer approved the M00 diagnosis and implementation plan
with “OK Aprovado” on 2026-12-09. The existing institutional decision log records
that scope. A subsequent “OK Aprovado” accepted the concrete M01 model and
definitions as the basis for M02; later additions retain their own review scope.

This is the single temporary execution plan for this delivery. It follows the
[working-plan policy](../../CONTRIBUTING.md#working-plans-and-published-guidance)
and the historical `docs/plans/` convention found in Git. It is not a new milestone
system, public publication, release summary or enduring source of financial meaning.
Keep its reviewed history in Git and remove it before stable publication. Final
delivery findings belong in the maintainer response; the concise release summary
belongs only in [release notes](../releases/README.md).

## M00 — Repository discovery and baseline

### Baseline identity and scope of observation

| Item | Observed state |
| --- | --- |
| Branch | `feature/finkore-2.2.1`. |
| Initial commit | `15c73825a0eb5eb4973a5b8a4165cbe9bee655f7`. |
| Initial working tree | Clean, including ordinary untracked-file inspection. No pre-existing local changes to preserve. Ignored local tools/caches are not release content. |
| Project/editorial delivery | Local lightweight tag `2.2` points to the initial commit. History includes `fb05a84` (“Version 2.2 - SEO Strategy”) and `402f1b7` (“Layout Adjustments 2.2”). The request reports publication; remote GitHub release state and live website equivalence were not inspected. |
| Normative Core | `2.1.0 stable` in CoreDoc, Specification and Agentic; release notes identify 2026-11-30. Its financial behavior is documented as unchanged from `2.0.5`. |
| Version-policy gap | No explicit separate project/editorial version policy was located. The `2.2` Git identity is not a Core-version declaration. Release notes have no 2.2 entry and say “No unreleased changes.” Do not manufacture a past release date or bump Core to reconcile this. |
| Maintenance package | Private `finkore` package `0.1.0`; locked development dependencies only. |
| Conformance formats | `finkoreConformance` and `finkoreVectorFile`: `0.1`; independent of delivery/Core versions. |
| Toolchain | Machine Node `v24.15.0`, npm `11.12.1`, Python `3.10.12`; Node satisfies `>=24.11.0 <25`. No bootstrap needed. |
| Contract inventory | Artifact checks report 447 requirements, 1,874 vectors in 47 files/six suites; 20 canonical Agentic operations. The 35 conformance operation labels include 15 conformance-local labels. |
| Error units | Release notes/conventions distinguish 32 cataloged errors from the 24 unique errors referenced by Agentic descriptors. Neither count is a new public measure. |
| Traceability | 363 COVERED, five PARTIAL and 79 NOT DIRECTLY TESTABLE requirements; acceptance coverage is not execution evidence. |
| Website inventory | 106 tracked HTML files, including three About compatibility aliases. Build reports one CoreDoc reader, 63 document readers and 42 portal outputs; build categories are not counts of indexable pages. |
| Normative comparison | `git diff --name-only 2.1.0..2.2 -- docs/coreDoc spec conformance agentic` is empty. This is a repository comparison, not financial execution. |
| Changed documents in M00 | Only this active plan. The baseline build changed no generated outputs. No public text, receipts, version declarations, workflow, source evidence or remote setting was changed. |

### Inspected ownership and document inventory

The inspection covered the requested root policies, workflows, local skills,
institutional/governance/decision/release/tool documentation, contract indexes and
scope, consumer guidance, evidence collections and generated Learn architecture.
It is a targeted repository assessment, not a new reading of every financial
clause, source paper, upstream implementation or interview. The baseline validators
provide the separately stated structural checks.

| Area / canonical paths | Existing responsibility and reuse | 2.2.1 disposition |
| --- | --- | --- |
| [AGENTS.md](../../AGENTS.md), [CONTRIBUTING](../../CONTRIBUTING.md), [governance](../governance/README.md) | Source order, final integration authority, compatibility, temporary plans and release gates. | Preserve authority; record substantive positioning decisions through the existing log. |
| [README](../../README.md) | Human discovery, Experts/Core/Network, generated metrics, five domains, adoption and limits. | Add a short architectural route; retain all institutional sections and metrics markers. |
| [BRANDING](../../BRANDING.md), [design direction](../institutional/website/design-direction.md), [messaging](../institutional/messaging.md) | Visual manual precedence, Aspekta, local artwork, palette and accepted communication. | Reuse layouts/assets; no identity replacement. The referenced `Finkore_MIV.pdf` was not located and is not claimed as reviewed. |
| [LICENSING](../../LICENSING.md), [SECURITY](../../SECURITY.md), [license ADR](../decisions/ADR-0001-mpl-2-license.md) | MPL baseline, consumer ownership, reporting boundaries; no certification. | Preserve; reference rather than add legal or regulatory interpretation. |
| [Institutional index](../institutional/README.md), [positioning](../institutional/positioning.md), [institutional architecture](../institutional/institutional-architecture.md), [terminology](../institutional/terminology.md) | Initiative identity, Core/Experts/Network responsibilities, accepted vocabulary. | Add the technical perspective without creating a fourth institutional area or two products. |
| [Communication governance](../institutional/communication-governance.md), [evidence register](../institutional/evidence-register.md), [decision log](../institutional/decision-log.md) | Claim scope, maturity, alternatives and actual human acceptance. | Record the new proposal and affected claim sources; preserve all prior receipts/dates. |
| [CoreDoc](../coreDoc/core-doc.md), [Specification](../../spec/README.md), [conventions](../../spec/conventions.md) | Foundation obligations, precise normative behavior, stable identifiers and compatibility. | Read-only authority. No requirement or governance-metadata edits are proposed. |
| [Conformance](../../conformance/README.md), [manifest](../../conformance/manifest.json), [traceability](../../conformance/traceability.md), [consumer guide](../../conformance/consumer-guide.md) | Expected observations, single discovery entry, coverage and bounded consumer claims. | Link to existing artifacts; preserve schemas, cases, labels and expected values. |
| [Agentic](../../agentic/README.md), [operations](../../agentic/operations.md), [safety](../../agentic/safety.md) | Twenty canonical operation semantics; execution and authorization remain consumer-owned. | Possible editorial entry link only; no descriptor, alias, effect or safety changes. |
| [Starting guide](../where-to-start.md), [implementation guide](../implementation-guide.md) | Domain-first adoption, exactness, deterministic context, errors, atomicity and worked cases. | Add contextual links if useful; do not duplicate their implementation workflow. |
| [Financial software responsibilities](../institutional/website/responsibilities.md) → `responsibilities.html` | Approved non-normative matrix, two text diagrams, persistence/authorization/concurrency boundaries. | Reuse as the detailed responsibility owner. Its exact acceptance does not approve a new named architectural model. Prefer a cross-link to a second full matrix. |
| [Why the contract leaves execution to its consumers](../institutional/editorial/articles/PUB-0015.md) → `article-contract-execution-boundary.html` | Approved PUB-0015 case and documented scope trade-off. | Link unchanged; avoid another historical scope-removal narrative or new founder attribution. |
| [Financial software auditability](../institutional/website/applied/auditability.md) → `applied-auditability.html` | Approved PUB-0017; logical history, failure observations and consumer evidence. | Reuse as an applied route; preserve body/receipt. |
| [Monetary integrity in financial software](../institutional/website/applied/monetary-integrity.md) → `applied-monetary-integrity.html` | Approved PUB-0018; exact values, rounding boundaries, residual policy and limits. | Reuse as an applied route; no new arithmetic or application policy. |
| [Research methodology](../institutional/research-methodology/README.md), [public method](../institutional/research-methodology/public-methodology.md) | Accepted methodology 0.1.0; source extent, attribution, contrary evidence and correction. | Explain its contextual authority without rewriting the method or renewing reviews. |
| [Experts](../../experts/README.md), collection-local instructions/records | Code Evidence, Research, Legacy and Reviews own their source identities, comparisons, validation and permissions. | Source references only; no new investigation, quotations, source selection or participant reuse. |
| [Knowledge Explorer model](../institutional/website/knowledge.md), [selection](../institutional/website/knowledge-selection.json) → `knowledge.html` | Seven exact approved directed links, build-time resolution, source/version receipts and limits. | Link to the static selected view. It is not a general knowledge graph, retrieval service or complete normative-evidence chain. |
| [Engineering Prompt Library](../institutional/website/prompt-library.md), [maintenance](../institutional/website/prompt-maintenance.md) → `engineering-prompts.html` | Seven canonical versioned prompts: four Home prompts and three static source-checking prompts. | Link without changing text, revisions, source receipts or interaction profiles. No second prompt catalog. |
| [Website architecture](../institutional/website/README.md), [maintenance](../institutional/website/maintenance.md), [discovery](../institutional/website/discovery.md) | Explicit sources/routes, bounded projections, static generation and metadata. | Extend the existing reader/portal pipeline for one architecture URL. |
| [Editorial registry](../institutional/editorial/publications.json), [policy](../institutional/editorial/policy.md), [maintenance](../institutional/editorial/maintenance.md) | PUB identities, exact approval, sources/permissions, visibility, related reading and eligible feed events. | A documentation chapter can follow the existing responsibility-reader precedent; do not invent a PUB identity or publication date. If made an article, use the complete existing article workflow. |
| [Metrics](../institutional/metrics/README.md), registry and generated `learn/data/metrics.json` | Sixty-four public indicator definitions, availability, explicit snapshots and bounded README blocks. | Consume current outputs; add no indicator or copied manual count. |
| [AI Visibility](../institutional/metrics/ai-visibility/README.md), `method.json`, `queries.json`, schema/tests | Accepted method/query/rubric/schema 1.0.0, nine primary and two diagnostic questions; no accepted quantitative baseline. | Preserve exact cohort definitions/denominators; evaluate coverage without experiments. |
| [Relaunch operations](../institutional/relaunch/operating-model.md), [deployment readiness](../institutional/relaunch/readiness-and-deployment.md) | Event-relative distribution/feedback and separately authorized execution. | Reuse; no new campaign, schedule or remote action. |
| [package.json](../../package.json), [tool guide](../tools/README.md), `.github/workflows/verify.yml` | Local/CI artifact checks; metrics and Python collection validators are separate. | Use actual scripts; add narrow regression tests only for changed publication behavior. |
| `.github/workflows/deploy-learn.yml`, [deployment procedure](../../.github/DEPLOYMENT.md), `learn/.htaccess` | Main-only verified tracked Learn upload; production Environment; bounded WWW redirect. | Read-only. Prepared redirect is not live verification. Preserve recorded transfer-risk acceptance and separate concrete deployment authorization. |
| `.agents/skills/` | Issue authoring and research analyst/reviewer instructions. | Contributor workflows, not official consumer knowledge skills. No new SKILL.md, vendor descriptor or runtime. |
| `docs/decisions/`, [release notes](../releases/README.md) | Existing ADR precedent and sole release-history location. | Prefer institutional decision log for positioning; no parallel ADR/approval system or closure report. |

### Website generation and public metadata

1. `build-learn-coredoc.js` renders the canonical CoreDoc. `build-learn-pages.js`
   renders explicitly registered Markdown; `learn-portal-pages.js` owns additional
   document/portal declarations. `build-learn-portal.js` composes selected portal
   content, eligible publications/topics and discovery outputs.
2. `selection.json`, the saved `learn/data/portal-content.json`, editorial registry,
   public metrics and `learn/related-evidence.json` have distinct ownership. Explorer
   and prompts use their receipt-bound adapters. Discovery is not publication permission.
3. `learn-discovery.js` checks registered routes, unique titles/descriptions, `lang=en`,
   canonical/social agreement, local links/fragments, reachability, sitemap and the
   supported microdata subset. Search indexes public pages and sections, not just pages.
4. `website:build` deterministically preserves the current asset UUID. Use `learn:build`
   only when assets/styles change; it rotates that UUID and refreshes the existing
   evidence export. `website:content:check` separately checks selected source freshness.
5. Runtime is static HTML/CSS/local assets. JavaScript has exact CoreDoc, Search and
   Home-prompt profiles. A new static chapter cannot inherit Search's controls.
6. Existing structured data uses microdata (`WebSite`, `Organization`, `Person`,
   `Article`, `TechArticle`); there is no JSON-LD script exception. Breadcrumbs and
   BreadcrumbList were deliberately removed. Do not restore them for this delivery.
7. Fenced Mermaid currently renders as escaped code, not as a visual diagram. Prefer
   existing semantic HTML/CSS or code-native static SVG with adjacent text; implement
   accessible generation once, without a new client diagram library or duplicate prose.
8. Use one canonical source and a generated reader. Public links to registered sources
   resolve to their readers; other repository documents resolve to GitHub. No recursive
   publication of institutional/research directories is permitted.

### What 2.2 already introduced

The local `2.1.0..2.2` comparison identifies 175 changed files. Relevant additions
are the two approved Applied knowledge guides, the responsibility chapter,
PUB-0019/PUB-0020, the separate PUB-0022 static checklist, PUB-0021 discovery of
the already published Core release, the selected Knowledge Explorer, expanded
prompt library, discovery/metadata validator, AI Visibility protocol, conditional
distribution guidance, recommendation presentation and hosting redirect preparation.
These are reuse candidates, not evidence that any new 2.2.1 artifact is approved.

Current editorial validation finds 22 records, 20 public eligible and two held.
PUB-0011 and PUB-0013 retain their derivative-permission holds. Approval and public
generation eligibility do not establish actual publication dates. Older M07/M08
summaries contain historical counts/states: use current registry/check outputs,
preserving their dated history instead of refreshing every old document.

### Existing capability, gap and terminology assessment

| Topic | Available today | Missing explanation or risk | Recommended treatment |
| --- | --- | --- | --- |
| Architectural adoption | Language-neutral contract, consumer guide, responsibility matrix and implementation examples. | No single entry consolidates architectural fit, dependency types and adoption modes. | One canonical positioning chapter, with links to existing details. |
| Contract perspective | CoreDoc → Specification, with derived Conformance and Agentic semantics. | “Layer” could imply a service hop, mandatory Domain Layer or execution middleware. | Define a conceptual design-time responsibility; draw it beside runtime components. |
| Knowledge perspective | Attributed evidence, method, governance, selected discovery, prompts and publications. | A broad “knowledge layer” could suggest a retrieval product or universal authority. | Explain available static artifacts, possible consumer uses and future work separately. |
| Relationship of perspectives | Core/Experts/Network already express institutional responsibilities. | New categories could become two products or replace that organization. | Two perspectives on the same corpus; precise contract authority inside broader contextual knowledge. |
| Verification | Artifact verification and guidance for bounded consumer execution claims. | “Financial behavior verification” could imply a maintained runner or certification. | Name the consumer's selection, observations and comparison; preserve independent validation separately. |
| Financial rules | Five bounded domains and explicit deferred behavior. | Stack examples could claim ledger, settlement, tax or regulatory coverage. | Domain/source links and explicit consumer/deferred responsibilities in each example. |
| AI adoption | Canonical operation descriptions, source-checking prompts and selected static Explorer. | “Agentic Ready” could be read as an executable Skill; the knowledge corpus as deployed RAG. | Preserve semantic readiness versus consumer execution; future Skill remains a proposal. |
| Design freedom | Consumer chooses architecture, API, language, decimal implementation and storage. | “Underneath product-specific business logic” in branding can be misread as deployment ordering. | Clarify by reference; do not rewrite brand identity to create a runtime layer. |
| Public terminology | No definition of either proposed named layer or the proposed dependency glossary was found in the inspected current prose. | New editorial terms could be mistaken for normative requirements or recognized industry standards. | Label them FinKore's proposed conceptual model, with source-backed disambiguation. |

The eight candidate glossary entries are Financial Domain Contract Layer, Financial
Domain Knowledge Layer, design-time dependency, knowledge dependency, runtime
dependency, consumer-owned implementation, financial domain obligations and financial
behavior verification. Their definitions are M01 work, not accepted terms in M00.
Compare them with middleware, Domain Layer, DDD, rules engines, financial frameworks,
SDKs, knowledge bases/graphs, specification-driven engineering, Agent Skills and RAG.
Use primary references for external definitions when drafting; no external terminology
survey or claim of established industry recognition has been performed in M00.

### Identity discrepancy and approval boundaries

The prompt calls “Financial software. Open to investigation.” the existing identity.
The accepted INST-D003 primary tagline is **“Understanding financial software.
Building better foundations.”** and remains in README. Home's registered title is
“Financial software, open to investigation”; its footer uses “Financial software
knowledge. Open to investigation.” These contextual variants do not supersede
INST-D003. Preserve all established roles; do not silently select a replacement.

“The knowledge layer behind reliable financial software.” is new proposed copy.
“Reliable” needs bounded context and must not imply measured reliability, universal
correctness or assurance. Recommend direct explanatory prose for the technical
entry; assess this phrase as optional supporting copy in M01, not a new main slogan.

The existing [communication workflow](../institutional/communication-governance.md#review-and-publication-workflow)
requires: “Substantive revisions require explicit founder review; editorial
corrections use ordinary maintainer review.” The new named positioning model falls
within that substantive scope. Existing approved text needs no repeat approval.
The requested M00/planning work and reversible local review preparation are authorized;
this document does not accept future exact wording or authorize remote delivery.

### AI Visibility coverage and baseline state

Q02 already addresses financial SaaS architecture, Q04 open specifications, Q05
language-independent verification, Q08 agent interaction and D01 project identity.
The set does not directly isolate stack selection, design-time versus runtime
dependency, or the two proposed layer terms. This is a static question-coverage
assessment, not observed model understanding or recommendation performance.

Keep version 1.0.0 unchanged. M08 should determine whether those gaps warrant a
prospective versioned supplementary cohort; do not add branded layer names to the
old spontaneous primary sample. A proposal must retain old exact bytes/IDs,
denominators, cohort separation and rationale before any acceptance or collection.

No accepted quantitative pre-publication baseline exists. The
[2026-12-06 waiver](../institutional/decision-log.md#website-ai-baseline-waiver)
accepted a private qualitative diagnosis and removed that timing prerequisite for
the then-current delivery only. It did not alter the scientific protocol, create
measurements, authorize provider calls or establish a reusable blanket waiver.
Do not reconstruct a 2.2 pre-change baseline or assert before/after improvement.
Any new study needs its own prospective conditions and applicable authorization;
do not make an unrequested experiment a new local documentation gate.

### Baseline verification results

All results below were observed on 2026-12-09, before adding this active plan.
Raw command output is temporary under `/tmp/finkore-221-m00-*.log`; it is not
committed release content or an enduring verification dependency.

| Command | Actual outcome / interpretation |
| --- | --- |
| `npm ci --no-audit` | Initial attempt produced no result and was interrupted (exit 130). Not counted as a successful install or network review. |
| `npm ci --no-audit --offline --cache .npm-cache --fetch-retries=0` | Passed; five packages installed from existing local cache. No dependency/version change and no fresh advisory query. |
| `npm run verify` inside sandbox | Failed: 223 of 230 tool tests passed; seven encountered subprocess/loopback `EPERM`. Subsequent chained checks were not reached in this attempt. |
| `npm run verify` with permitted process/loopback access | Passed, exit 0: all 230 maintenance-tool tests, architecture, conformance, Agentic, documentation, traceability, Learn synchronization, licensing and whitespace checks. |
| `npm run metrics:test` inside sandbox | Failed on subprocess restrictions; not a valid successful baseline. |
| `npm run metrics:test` with permitted subprocess access | Passed, exit 0: 24 tests, none skipped. |
| `npm run metrics:check` | Passed: 64 public indicators; source fingerprint `cf78d4e4e940`. No financial execution. |
| `npm run website:content:check` | Passed: current selected source projection, zero changed outputs. Its “0 pages” message describes this freshness check, not an empty website. |
| `npm run editorial:check` | Passed: 22 records, 20 public eligible, two held drafts. No new approval or publication. |
| `npm run engagement:check` | Passed: no recorded feedback/adoption/outreach events; this does not prove no real-world activity. |
| `npm run experts:check` | Passed: 431 comparisons, 278 bindings, 73 targets; four current collections, 431 current freshness records. These units do not measure independently validated knowledge. |
| `npm run learn:evidence:check` | Passed: 60 selected exported sources, 163 bindings. |
| `npm run code-evidence:check` | Passed: existing collection metadata and generated navigation current. No upstream behavior executed. |
| `node docs/tools/ai-visibility.js --check` | Passed; explicitly reports no baseline collection/provider call/public output. |
| `node --test --test-isolation=none docs/institutional/metrics/ai-visibility/test/*.test.js` | Passed: 10 synthetic method/counting tests, none skipped. Not model-response evaluation. |
| `npm run website:build` then `git diff --exit-code -- learn/` | Passed: one CoreDoc reader, 63 document readers, 42 portal outputs; no generated changes. The working tree remained clean. |
| `npm run release:check` on the initial tree | Passed, exit 0: Core target 2.1.0, 571 inspected text files and 7,315 HTML links. This establishes only the initial tree's artifact gate, not 2.2.1 release readiness. |

Not executed: a fresh `dependencies:audit` (required at actual release preparation),
remote CI/hosting/crawler/property inspection, provider experiments, independent
financial review, consumer financial execution, or browser accessibility/performance
measurements. Google Chrome is installed; browser automation/control availability
and actual visual evidence still need establishing in M03/M05/M11. No accessibility
certification, mobile-device observation or live-site equivalence is inferred.

After adding this plan, `npm run verify` passed again with permitted subprocess
and loopback access: all 230 tool tests passed, none skipped, and all subsequent
documentation, traceability, Learn and licensing checks passed (exit 0). The plan's
local links were also checked directly; no trailing whitespace was found. Only this
untracked plan is present in the final working-tree diff. The stable-publication
gate was not repeated on the plan-containing development tree.

### Duplication and regression risks

| Risk | Consequence | Control / affected area |
| --- | --- | --- |
| Parallel positioning/matrix copies | Contradictory authority and stale consumer guidance. | One chapter and existing responsibility matrix; short links elsewhere. |
| Hand-edited HTML or metadata | Markdown/HTML/index divergence. | Existing explicit source/route registration and deterministic generation. |
| Changed receipt-bound sources | Previously approved prompts, Explorer edges or articles become stale. | Avoid body changes; inspect exact affected source/approval dependencies before necessary edits. Never refresh hashes as approval. |
| Mistaking diagrams for runtime routing | FinKore appears required in request flow. | Side reference, labeled relation types, textual alternatives, explicit consumer execution. |
| New graph/diagram runtime | Extra JavaScript, poor mobile readability and expanded profiles. | Static accessible diagrams; existing renderer and shared design. |
| New primary menu or homepage treatment | Unnecessary redesign and discovery regressions. | Contextual architecture link and a reused Home component; present meaningful placement alternatives before final visual choice. |
| Schema changes without semantic need | JSON-LD exception or invented article/author/date facts. | Reuse current microdata; assess a bounded extension only if warranted. No BreadcrumbList revival. |
| Search/recommendation regressions | Unreachable route, duplicate recommended-reading blocks, incorrect page counts. | Existing discovery graph tests, one reading-note block, unique metadata and registered sitemap membership. |
| Unscoped source publication | Exposes drafts or participant-derived material. | No new evidence selection, excerpt or permissions inference. |
| Version conflation | False Core 2.2.1 or format/package bump. | Separate delivery policy; preserve Core 2.1.0 and fixed publication checker target. |
| Retained working plan | Actual release gate fails. | Remove this plan after its reviewed state is preserved in ordinary Git history; final gate on the actual plan-free tree. |
| Optional evidence checks entering Core | Core verification acquires source-catalog/Python dependency. | Preserve independent Core and metadata CI boundaries. |

## Proposed implementation shape and decisions for review

The implementation plan was accepted on 2026-12-09; these rows retain the proposed
direction reviewed with it. That acceptance authorizes local preparation, not the
exact content subsequently written or remote publication. The existing decision
log now records acceptance of the concrete M01 FK221-D01/D03 model; remaining decisions are
resolved when their relevant review material exists.

| Decision | Proposal and motivation | Alternatives | Impact, consequences and recommendation |
| --- | --- | --- | --- |
| FK221-D01 — Technical model | Define both named layers as complementary conceptual perspectives, with the contract's authority distinguished from contextual evidence. | Keep current unnamed responsibility explanation; select only one named perspective. | Add a non-normative chapter and terminology links; no Core/Experts/Network reorganization. Recommend both with plain-language definitions and explicit non-runtime boundaries; founder review before adoption as institutional positioning. |
| FK221-D02 — Canonical owner and route | Use `docs/institutional/architectural-positioning.md` and one `learn/architecture.html` reader titled “Building Financial Software with FinKore”. Keep glossary/boundary definitions in that chapter and concise entries/pointers in existing terminology. | Enlarge the exact-approved responsibility chapter; use a different single descriptive URL; make a registry article. | New source/registered reader plus contextual links; no copied knowledge catalog. Recommend a documentation chapter, matching the responsibility-reader precedent. Exact body/presentation acceptance before public eligibility. |
| FK221-D03 — Identity and technical phrase | Retain accepted INST-D003, existing Home copy and brand slogans; explain the knowledge perspective in supporting prose. | Adopt the proposed “knowledge layer behind reliable…” line as secondary copy after bounded review; replace the primary slogan. | Optional messaging clarification; no logo/hero identity replacement. Recommend supporting prose and preserve the primary tagline. Existing accepted identity needs no renewed acceptance. |
| FK221-D04 — Home entry | Add a short “Building financial software?” entry using an existing editorial component; compare a placement near CoreDoc with a placement after Prompt Library in local review. | Contextual CTA within existing CoreDoc introduction; dedicated reused split-panel. | Changes limited to Home template and shared reusable presentation if needed. Recommend the smallest clearly visible CoreDoc-adjacent entry; obtain preference only if the preview reveals materially different viable layouts, as the request requires. No primary-menu expansion by default. |
| FK221-D05 — Delivery version | Document 2.2.1 as project/editorial delivery; retain Core 2.1.0, formats 0.1 and private tools 0.1.0. Record the policy in existing release/contributor guidance. | Continue informal Git-only delivery labels; couple editorial deliveries to new Core releases. | Proposed Unreleased entry “FinKore 2.2.1 — Architectural Positioning”; fixed Core release checker remains 2.1.0. Recommend explicit separate policy, with maintainer acceptance before final release wording; no invented 2.2 date or retrospective event. |
| FK221-D06 — AI questions and future foundation | Assess optional supplementary architecture questions and write a conceptual future-Skill direction; keep accepted queries untouched. | Defer additional questions entirely; propose a separately versioned future cohort. | Future direction in `docs/institutional/knowledge-foundation.md`; no executable Skill, provider descriptor, RAG, MCP, service or experiment. Recommend preserve 1.0.0 and document gaps before proposing any new cohort. |

Potentially affected existing sources: README, institutional index/terminology and
decision log; messaging/claim register only for actual new claims; implementation
and starting guides for concise links; website architecture/maintenance/discovery
for changed ownership or presentation; `learn-portal-pages.js`, `build-learn-portal.js`,
`learn-presentation.js` and reader registration as required; narrow existing tests;
release/contributor guidance. `check-release-content.js` needs only a bounded route
profile adjustment if the existing reader profile cannot express the accepted page.
Do not change its Core target. CSS changes are conditional, not a planned redesign.

Generated outputs may include the new reader, Home, affected document/portal readers,
search index and sitemap. Publication manifest changes must reflect genuine registered
publication changes only; RSS changes require a real eligible dated event. Broad
HTML regeneration caused by an authorized asset UUID rotation is presentation-only,
but its source/output diff still needs review. No new metric definition is proposed.

## Executable task list

Task IDs use FK221 to distinguish this request's M00–M13 from earlier institutional
milestones with the same numbers. Work sequentially; do not mark a downstream
milestone complete while its required decisions or checks remain open.

### M00 — Discovery (complete)

- [x] FK221-00.1 Record branch, initial commit, clean-tree state and supported toolchain.
- [x] FK221-00.2 Inspect requested policy/source families, ownership, local skills,
  editorial permissions, website generation, public metadata and technical guidance.
- [x] FK221-00.3 Compare local 2.2 with 2.1.0; identify editorial artifacts and unchanged
  normative directories, current Core/format/tool versions and version-policy gap.
- [x] FK221-00.4 Establish actual baseline checks, environment failures/retries and
  unexecuted external/financial/browser work without fabricated results.
- [x] FK221-00.5 Diagnose terminology, tagline discrepancy, reuse, duplication and
  regression risks; prepare concrete decision options and the task list below.
- [x] FK221-00.6 Maintainer reviewed and approved the diagnosis and implementation
  plan with “OK Aprovado” on 2026-12-09; recorded in the institutional decision log.

### M01 — Terminology and conceptual model (depends on M00 review)

- [x] FK221-01.1 Draft all eight concepts, each with definition, purpose, responsibility,
  FinKore relation, example, limits, likely misreading and relationships.
- [x] FK221-01.2 Compare all eleven adjacent concepts listed above using primary
  definitions where needed; distinguish conceptual dependency from consumer Domain Layer
  and evidence relationships from an executable knowledge graph/retrieval service.
- [x] FK221-01.3 Reuse existing terminology and matrix, identify overlap/difference of
  the two perspectives, and state these are project-proposed concepts, not industry standards.
- [x] FK221-01.4 Check comprehensibility for architects/developers/agent readers through
  static review; record no claim of observed LLM interpretation or independent validation.
- [x] FK221-01.5 Present FK221-D01/D03 and concrete definitions/boundary matrix in the
  existing decision log for founder review; preserve accepted identity/decisions.

### M02 — Canonical positioning chapter (depends on M01 model disposition)

- [x] FK221-02.1 Create the single proposed chapter with executive summary and the
  difference between choosing a technology stack and specifying financial behavior.
- [x] FK221-02.2 Map CoreDoc/Spec/Conformance/Agentic authority and all contextual
  collections, methodology, Explorer, publications and governance; never draw automatic
  evidence-to-requirement acceptance.
- [x] FK221-02.3 Define architecture reference/domain contract/application/infrastructure/
  executable/knowledge boundaries; link to the existing consumer responsibility matrix.
- [x] FK221-02.4 Cover all requested consumer duties: application architecture/language/
  frameworks, implementation, persistence, authentication, authorization, integrations,
  business policy, operational security, acceptance execution, regulatory interpretation,
  independent audit and accounting outside Core.
- [x] FK221-02.5 Describe five modes (knowledge reference; requirements/architecture;
  specification-driven development; technical review/conformance evaluation; AI-assisted
  engineering), each with trigger, artifacts, expected output and unsupported conclusion.
- [x] FK221-02.6 Add current scope/deferred topics and all fourteen requested FAQ answers:
  identity, architectural fit, middleware, framework, financial library, installation,
  languages, existing libraries, existing applications, coding agents, implementations,
  regulatory compliance, evaluation and outside-scope behavior. Cite owning sources.
- [x] FK221-02.7 Review exact chapter and route choice FK221-D02 without duplicating
  requirements, technical workflows, approved articles or the responsibility matrix.

### M03 — Responsibility diagrams (depends on M02 meaning)

- [x] FK221-03.1 Prepare four information-bearing diagrams: illustrative traditional
  runtime architecture; knowledge-to-contract-to-consumer engineering; illustrative
  AI-assisted engineering; and applications with coexisting runtime/knowledge dependencies.
- [x] FK221-03.2 Place the contract beside execution components. Label knowledge,
  normative refinement, acceptance expectations and execution distinctly. Show reviewed
  normative acceptance between source investigation and CoreDoc; Conformance supplies
  expectations and Agentic projects operation semantics rather than executing them.
- [x] FK221-03.3 Apply the FinKore webdesigner skill for visual implementation, read its
  instructions, reuse brand/shared styles and select an existing-generation-compatible
  static representation. Provide adjacent readable text and accessible names/descriptions.
- [x] FK221-03.4 Check mobile reading order/overflow and no-JavaScript meaning. No
  logo change, diagram runtime/library, decoration-only image or mandatory architecture.

### M04 — Four illustrative stack examples (depends on M03 responsibility model)

- [x] FK221-04.1 Draft TypeScript SaaS: Vue or React, TypeScript, Node.js, PostgreSQL,
  a consumer-selected decimal library and FinKore as a domain-contract reference.
- [x] FK221-04.2 Draft enterprise example: Java, Spring Boot, PostgreSQL, BigDecimal
  or a consumer-selected library and the same conceptual reference.
- [x] FK221-04.3 Draft dedicated-ledger platform: application/domain implementation,
  ledger and event/integration infrastructure; ledger postings/accounting remain external.
- [x] FK221-04.4 Draft agent-assisted workflow: requirements, coding agent, current
  FinKore sources, consumer repository/native tests and manifest-selected vectors.
- [x] FK221-04.5 For each record context, problem, component roles, FinKore use,
  relevant domains/artifacts, consumer decisions and unsupported guarantees. Label all
  four illustrative, with no certification, compatibility test, real adoption or universal
  stack recommendation. Do not implement systems or pick financial packages as advice.

### M05 — Generated architectural entry (depends on M02–M04 source review)

- [x] FK221-05.1 Produce a temporary review reader outside `learn/` until exact
  positioning/content acceptance; explicit draft label, no canonical and noindex/nofollow.
- [x] FK221-05.2 Register only the accepted `architecture.html` source/reader in the
  existing declarations. Reuse shared navigation, reader layout and recommended reading.
- [x] FK221-05.3 Cover the requested ten sections: opening, position, two perspectives,
  five domains, consumer responsibilities, example stacks, agent-assisted work, start
  routes, FAQ and recommended reading. Use source sections rather than a second HTML body.
- [x] FK221-05.4 Link CoreDoc, specifications, implementation guide, consumer guide,
  Agentic, Explorer, prompts and both approved applied guides. Keep exactly one shared
  recommended-reading block and no additional primary menu by default.
- [x] FK221-05.5 Generate unique title/description, canonical/social metadata, search
  and sitemap entries; check headings, keyboard paths, contrast and mobile behavior.

### M06 — Home adoption route (depends on M05 accepted destination)

- [x] FK221-06.1 Review Hero, navigation, prompts, CoreDoc, evidence routes,
  recommendations, footer and shared components against the current source order.
- [x] FK221-06.2 Prepare the minimal “Building financial software?” / “Explore the
  architecture” entry near the CoreDoc path. If placements have materially different
  viable visual outcomes, show local alternatives for maintainer selection before final design.
- [x] FK221-06.3 Update only the owning template and regenerate; retain mission,
  slogans, original fragments, four Home prompts/eight controls and page-specific scripts.

### M07 — README integration (depends on canonical architecture route)

- [x] FK221-07.1 Add “Where FinKore fits”: design-time reference, consumer implementation,
  reading without installation, illustrative stack coexistence, agents, Core limits and
  direct links to canonical chapter and website. Keep it short; a compact diagram only
  if it improves the existing README structure.
- [x] FK221-07.2 Preserve Experts/Core/Network, method, governance, licensing,
  limitations and generated metric markers. Add concise starting/implementation links if needed.
- [x] FK221-07.3 Prepare repository-description/topic suggestions in the maintainer
  response, grounded in observed scope; no remote GitHub metadata edits.

### M08 — Discoverability and consistency (depends on M05–M07)

- [x] FK221-08.1 Check Home, architecture, README, Core, implementation guide,
  responsibilities, Agentic, About, publications and metadata for consistent meanings;
  prefer links over editing already approved exact bodies.
- [x] FK221-08.2 Check the eight requested search intents against real sections:
  stacks, SaaS architecture, domain contracts/rules, language independence, agent-assisted
  engineering, knowledge layers and auditability. Do not create duplicate keyword pages.
- [x] FK221-08.3 Reuse current discovery/index generation and supported microdata.
  Assess WebPage/TechArticle suitability only against visible facts and existing author
  ownership; defer infrastructure expansion if unnecessary. No JSON-LD exception,
  BreadcrumbList, invented author/date, review score or SoftwareApplication identity.
- [x] FK221-08.4 Evaluate query coverage as described in M00. If needed, propose a
  new version/supplementary cohort with preserved prior set and comparability limits;
  do not mutate 1.0.0 or collect observations. Record unmeasured baseline and bounded waiver.

### M09 — Future knowledge foundation (depends on established M01/M08 boundaries)

- [x] FK221-09.1 Draft a non-normative enduring conceptual direction in the existing
  institutional structure: artifact discovery, authority, selected evidence/limitations,
  Explorer contribution, progressive disclosure and possible future official Skills.
- [x] FK221-09.2 Specify future design considerations: pin Core release plus exact
  repository/manifest/source versions; start with task/domain, retrieve narrow canonical
  clauses, add acceptance cases and contextual evidence only as needed; retain source
  direction, validation state, currentness and permission. Fail explicitly on unavailable
  sources and avoid copying a second knowledge base or loading the whole corpus.
- [x] FK221-09.3 Distinguish currently available artifacts, consumer possibilities
  and future proposals. Document requirements to evaluate later; no SKILL.md, vendor
  descriptor, executable retrieval, RAG, MCP, service or benchmark implementation.

### M10 — Static editorial/adversarial review (depends on complete candidate)

- [x] FK221-10.1 Review as architect, financial engineer, domain specialist, coding
  agent, documentation reviewer, first visitor and maintainer. Label these internal
  perspectives; no simulated professional sign-off or actual model response claim.
- [x] FK221-10.2 Evaluate every requested quality item: comprehension, architectural
  fit, five-domain accuracy, ownership, citations, limitations, knowledge/obligation
  distinction, no invented capabilities/adoption, duplication, contract/governance/
  accepted-decision consistency, brand/mobile access and usefulness without AI.
- [x] FK221-10.3 Challenge all eight misreadings: banking engine, compliance guarantee,
  prerequisite installation, database/ledger replacement, transaction implementation,
  universal system validation, universal truth from evidence and executable Super Skill.
  For each, locate possible trigger text/diagram, assess severity, correct and recheck.
  Keep working dispositions in this plan or temporary review context, not a new report.

### M11 — Verification and regression (depends on reviewed candidate)

- [x] FK221-11.1 Add narrow publication-invariant tests in existing reader/portal/
  discovery/recommendation suites only for real generator/profile changes: source-reader
  synchronization, approved route eligibility, metadata/reachability, text alternatives,
  no new script/controls and reused reading block. Do not test prose by mirroring it.
- [x] FK221-11.2 Run locked installation and `npm run verify`; separately run
  `metrics:test`, `metrics:check`, `website:content:check`, `editorial:check`,
  `engagement:check`, the AI Visibility validator/tests and applicable evidence checks.
  Existing `tools:test` covers documentation, build, discovery, traceability and prompts.
- [x] FK221-11.3 Build with `website:build` and check generated synchronization. If
  CSS/assets changed, use `learn:build` and review the complete asset/output diff first.
- [x] FK221-11.4 Inspect new page, Home and affected readers at 320, 390, 768, 1280
  and 1440 CSS pixels: no horizontal overflow, text/diagrams/tables, headings, focus,
  keyboard/skip/menu, source/fragment links, contrast and no-JavaScript content. Establish
  browser control; disclose unavailable checks instead of claiming visual coverage.
- [x] FK221-11.5 Follow existing three-run laboratory performance budgets for affected
  page families; new families get observations without invented improvements. Retain
  temporary samples privately; distinguish emulation from devices or actual browser zoom.
- [x] FK221-11.6 Compare final diff against the initial commit for CoreDoc/spec/
  conformance/Agentic. Require unchanged obligations, requirement/vector IDs, portable
  errors, operation descriptors, formats, expected results and CoreDoc evolution fields.
  Classify any strictly referential change explicitly; no financial execution inference.
- [x] FK221-11.7 Record executed/passed/failed/unexecuted commands and environment
  limitations separately; resolve failures or identify their concrete remaining impact.

### M12 — Versioning, release notes and governance (depends on M10/M11)

- [x] FK221-12.1 Obtain disposition of FK221-D05 and document the separate editorial
  delivery policy in existing guidance. Preserve Core 2.1.0, formats 0.1, tools 0.1.0
  and publication checker's fixed Core target; no indiscriminate version replacements.
- [x] FK221-12.2 Prepare the Unreleased entry “FinKore 2.2.1 — Architectural
  Positioning”: motivation, two perspectives, chapter/reader/README/discovery/future
  direction, limits, compatibility and actual verification. Explicitly unchanged
  financial behavior; no completed-release status or invented publication date.
- [x] FK221-12.3 Record substantive conceptual/content acceptance only from actual
  attributable maintainer statements in the existing log. Preserve prior approvals,
  participant/source permissions, held drafts and independent-validation limitations.
- [x] FK221-12.4 Run a fresh `npm run dependencies:audit` at release preparation,
  recording actual advisory-query date/scope/result separately from local verification.
- [ ] FK221-12.5 Exercise `release:check` on a disposable proposed-release tree with
  the active plan removed; never weaken the gate or promote contract semantics to pass it.
  Preserve reviewed plan history through authorized local commits, then remove the plan
  and repeat locked install, verification, dependency review and publication gate on the
  actual final tree. No remote/tag/release/deployment action without specific authorization.

### M13 — Final delivery assessment (depends on final candidate checks)

- [ ] FK221-13.1 Provide the requested ten-part final assessment in the maintainer
  response: executive outcome; final definitions; website/source/navigation/metadata/index
  changes; repository/decision/test/generated changes; normative impact; actual verification;
  limitations/pending decisions; qualitative strategic readiness; next milestone; release state.
- [ ] FK221-13.2 Compare with this initial commit and verify every requested Definition
  of Done item. Do not declare the entire release complete while acceptance, browser checks
  or required publication gates are pending. Remove this completed temporary plan from the
  release tree; do not archive it as a new closure/review-evidence document.
- [ ] FK221-13.3 Classify Ready, Ready with limitations or Blocked using actual gates.
  Distinguish local release readiness from remote publication/deployment authorization.
  Recommend future Skill selection/versioning/evaluation design and a prospective visibility
  cohort if warranted; do not implement a Skill, provider experiment or future benchmark.

## M01 implementation and static terminology review — 2026-12-09

The owning source is `docs/institutional/architectural-positioning.md`: the initial
conceptual chapter, eight full glossary profiles, authority matrix and eleven
adjacent-concept comparisons. The institutional index and terminology page link
to it with explicit proposed status. The existing claim register adds bounded
INST-C034–INST-C039, and the decision log records the real plan approval plus
pending FK221-D01/D03 proposals. No definition is copied into a second glossary.
No website reader, route, publication identity, asset, source receipt or runtime
was added. M02's complete adoption chapter remains dependent on model disposition.

This is an internal static review of source wording, not user research, observed
LLM interpretation, independent specialist validation or a model experiment.

| Review criterion | Source check, correction and disposition |
| --- | --- |
| Understandable to architects | Dependency relationships separate information, engineering use and executable software. Corrected an initially categorical availability statement to say reference use alone creates no production availability requirement; optional consumer retrieval remains separately owned. |
| Understandable to developers | Each concept has a definition, purpose, responsibility, FinKore relation, example, limits, likely misreading and related concepts. Actual conformance requires evidence; consumer ownership does not imply a previously evaluated implementation. |
| Explicit for agent readers | Full category names and source authority are stated directly. Derived expected results and Agentic semantics cannot define new requirements. Skills, RAG and runtime claims are separated from available sources. This is a static assessment, not measured LLM understanding. |
| No implied executable layer | Contract beside implementation conceptually; no interception, installed financial package, server or automatic enforcement. Knowledge and runtime dependencies can coexist. No executable graph or retrieval pipeline is inferred from traceability. |
| No required application architecture | The Domain Layer comparison explicitly allows other layouts and does not mandate DDD, microservices, aggregates, database design, APIs or frameworks. |
| Editorial model preserves normative authority | CoreDoc/Specification authority is distinguished from derived Conformance/Agentic artifacts and contextual evidence. Normative modalities and applicability are retained. The matrix links existing detailed responsibilities rather than rewriting them. |
| Institutional compatibility | Core/Experts/Network responsibilities and INST-D003 remain unchanged. The “reliable financial software” phrase is evaluated as an unadopted candidate; direct explanatory copy is recommended. |
| Source-backed adjacent comparisons | Inspected original publisher/project documentation and abstract/metadata for two papers. The Evans reference page/PDF was inaccessible; the chapter instead cites accessible Microsoft guidance and does not claim to have read Evans's text. No external endorsement or industry recognition of the proposed categories is inferred. |
| Publication and validation limits | Source/permission states, independent validation and approval remain separate. Existing exact-approved responsibilities, articles, prompts and Explorer selection are unchanged. Static consultation is not execution or certification. |

M01 verification so far:

- Locked offline installation passed using the same real command recorded for M00;
  five cached dependencies were installed without a fresh advisory query.
- The initial `npm run verify` attempt passed 229 of 230 tool tests. The deployment
  fixture rejected the new permanent decision-log heading because the existing
  copied-plan guard matched “FinKore ... plan approval”. Subsequent chained checks
  were not reached in that attempt. Renamed that heading to “Architectural positioning
  preparation approval” and retained the stable explicit fragment; no validator,
  test or publication rule was weakened.
- The focused `node --test --test-isolation=none docs/tools/test/build-learn-assets.test.js`
  recheck passed all four tests, including deployment/publication checks.
- `npm run metrics:check`, `website:content:check`, `editorial:check` and
  `engagement:check` passed. Indicator source `cf78d4e4e940` and existing publication
  eligibility are unchanged. No source receipt was renewed.
- Direct documentation-link and whitespace checks passed. The existing Markdown
  renderer accepted the source into `/tmp/finkore-221-m01-review/architecture.html`,
  labeled as a review draft with noindex/nofollow and no canonical URL or script.
  This is a renderer smoke check, not visual/browser or accessibility validation.
- A one-off static completeness check found all eight definitions with their seven
  required profile fields and all eleven comparison rows. No new test file or tool
  was needed for this prose-only change.
- The final `npm run verify` passed after the heading correction (exit 0): all
  230 maintenance-tool tests, none skipped, followed by documentation/traceability,
  CoreDoc/reader/portal synchronization, license and whitespace checks. Learn reports
  zero changed outputs. The protected CoreDoc/spec/conformance/Agentic/Learn/package
  paths have no diff against the initial commit. No external experiment, financial
  execution, fresh dependency audit or remote publication was performed.

## Historical handoff before expanded-chapter acceptance

M00 delivered the diagnosis and task list, and the maintainer approved the plan
on 2026-12-09. M01 now supplies the proposed conceptual model, eight glossary
profiles, authority matrix, eleven adjacent-concept comparisons and static terminology
review. The maintainer subsequently accepted the concrete M01 model with “OK Aprovado”
on 2026-12-09; the existing decision log records the exact source receipt and scope.
M02–M04 source preparation and M05.1 isolated reader review are delivered. The
expanded chapter and reader proposal now await the distinct FK221-D02 content/
presentation acceptance before public registration; M05.2 onward remain pending.
No repeated approval of the model, plan or existing institutional identity is needed. The full 2.2.1 delivery
is **not ready for release** at this stage.

The significant-change evaluation through the current local review is: no CoreDoc/normative,
conformance/traceability, portable-error or Agentic change; new institutional claim
and decision IDs only, with existing identifiers preserved; no tool/test change
required. Proposed institutional sources and their discovery pointers agree; no
public reader changed or needed regeneration. Applicable local checks pass after
the documented heading correction. The active plan deliberately prevents stable
publication until removed. Fresh dependency review and downstream delivery checks
remain future work. Actual plan and M01 model approvals are recorded separately;
acceptance of later additions, external validation and remote authorization are not inferred.

## M02–M04 and isolated M05 review — 2026-12-09

The single canonical chapter now supplies the full M02 structure: executive
summary, technology-versus-financial-semantics problem, both accepted perspectives,
twelve-source ownership map, consumer duties and conceptual boundaries, five
adoption modes with all four requested fields, current scope and fourteen source-
linked FAQ answers. The existing detailed responsibility matrix and guides remain
canonical; no financial requirement text or expected outcome was duplicated.

M03 adds four labeled text diagrams using the existing technical reader's native
code-block treatment, keyboard scrolling and adjacent prose alternatives. They
separate consumer runtime interaction, knowledge/reference relationships, reviewed
normative acceptance and illustrative agent task progression. FinKore is lateral to
consumer runtime responsibilities. M04 adds four illustrative stack examples, each
with context/problem, component responsibilities, FinKore use, domain scope,
canonical sources, consumer decisions and explicit unsupported guarantees.
No stack was implemented, compatibility-tested, certified or claimed as adoption.

Applied the FinKore webdesigner skill and inspected its technical-reader reference.
The preview reuses the repository's reader, existing implementation-guide artwork,
local Aspekta/CSS, native contents navigation and the one existing recommended-
reading component. No new CSS, asset, script, dependency, illustration, publication
registry, consumer Skill or financial implementation was introduced.

The review tree is `/tmp/finkore-221-architecture-review/`; the source is copied
there as `architecture.source.md` only for review. The new reader is marked draft,
noindex/nofollow and has no canonical URL. It has zero scripts and exactly one
recommended-reading block, reusing current public registry titles/summaries and
attribution for PUB-0017/PUB-0018/PUB-0015/PUB-0016. No record/body/receipt was changed.
The existing preview server was also exercised against this temporary tree on
loopback port 8767. That tool session subsequently terminated (exit 143); the
standalone HTML/assets remain available for review. The temporary server helper
can be rerun locally if an HTTP preview is needed.
Review files and captures are not released artifacts or verification dependencies.

Static adversarial review of this candidate (internal, not observed LLM responses):

| Possible misreading | Trigger assessed and correction / current disposition |
| --- | --- |
| Banking engine | An architecture title and runtime drawing could imply an executable product. Opening, glossary, component roles and implementation FAQ explicitly place execution with consumers. |
| Compliance guarantee | “Verification” and a financial contract could suggest assurance. Consumer duties, scope and the direct regulatory FAQ preserve professional/regulatory assessment and explicitly deny guarantees. |
| Prerequisite installation | Named layers or tool setup could suggest a required financial package. Dependency sections and installation FAQ distinguish reading from maintenance setup and consumer execution tooling. |
| Database or ledger replacement | Stack examples could assign persistence/posting to FinKore. Source map and Example C leave both with their respective consumer components; concrete accounting remains outside Core. |
| Transaction implementation | Workflow arrows could be mistaken for an execution protocol. Diagram legends, textual alternatives and consumer boundaries state illustrative relationships and deny provided implementation/transaction guarantees. |
| Validation of all systems | Generalized testing language could suggest complete conformance. Adoption/evaluation FAQ and scope require selected applicability, actual observations and limits, preserving finite coverage and native evidence. |
| Universal truth from evidence | A broad Knowledge Layer could flatten authority. Accepted definitions, source map and review/acceptance gate retain evidence, interpretation, obligations, expectations and independent validation separately. |
| Executable Super Skill | Agent flow and Agentic labels could imply an installed agent system. Diagram 3, Example D and current/possible/future states explicitly preserve consumer integration and unavailable future Skill/RAG/MCP capability. |

Browser inspection used Chrome 146.0.7680.177 headless on loopback, desktop emulation,
device scale 1, with page JavaScript disabled. At 320/390/768/1280/1440 CSS pixels,
DOM checks observed one H1, all fourteen FAQ headings, four focusable diagram
regions, one recommendation block, no missing rendered images, no canonical URL
and no page-wide horizontal overflow. Wide tables/diagrams deliberately scroll
within their regions, with adjacent text descriptions. At 320 px, Tab reached
“Skip to content” and ArrowRight scrolled the focused first diagram by 40 px.
Accessibility-tree inspection exposed headings; this is not screen-reader delivery,
real-device testing, a formal accessibility audit or a reliability measurement.

Visually inspected desktop/mobile opening and diagram captures, the desktop
recommended-reading component and the mobile FAQ. Sources and selected artwork
retain the existing reader identity. The first diagram's reference arrows were
clarified after that review; the final browser recheck passed again at all five
widths, and the final desktop diagram and mobile stack-table captures were inspected. Captures and raw
observations remain under `/tmp/finkore-221-architecture-captures/` and
`/tmp/finkore-221-browser-observations.json`. No field-performance result, matched
baseline improvement or three-run M11 performance acceptance is claimed here.

The eight accepted M01 definition profiles were compared with local commit
`31e8baf` and are byte-for-byte unchanged. Their approval is preserved in the
existing decision log; the current draft's new content and reader are the distinct
FK221-D02 review packet. This is not a request to reapprove the accepted model,
existing identity, source permission or earlier publication receipts.

Local checks completed before the final presentation-only diagram clarification:
locked offline install, `npm run verify` (230 tests, all passed), `metrics:check`,
`website:content:check`, `editorial:check`, `engagement:check`, `website:build` and
`git diff --exit-code -- learn/` all passed. Generation reported zero changed
outputs. The final `npm run verify` repeated successfully after all chapter
changes: 230 tests passed, none skipped, and all subsequent documentation,
traceability, reader synchronization and license checks passed (exit 0). The final
browser recheck also passed. Direct Markdown-link and whitespace checks passed
after recording these outcomes. No network-backed dependency audit, remote action or financial execution
was performed. Stable publication remains blocked by the active plan as intended;
M05 public registration, new-route metadata/index integration, Home/README and the
remaining milestones are pending FK221-D02 acceptance and subsequent local checks.


## Accepted chapter and integrated candidate — 2026-12-09

The maintainer answered “aprovado” to FK221-D02's concrete expanded chapter and
technical reader. Its separate receipt records the reviewed source and the
status-only public-source update. M01 definitions remain byte-for-byte unchanged.
M05 registers one source-derived route, exact-source acceptance checking, the
existing recommended-reading selection, accessible tables/diagrams and WebPage
microdata without a new publication date/author. Home's existing CoreDoc introduction,
Core, Research & Evidence, README and About's embedded README supply discovery.
Primary navigation and the accepted identity/assets remain unchanged.

Search includes the page and eight source-derived glossary destinations. The
first integrated discovery test exposed the missing section results; the existing
index generator was extended, rather than weakening the assertion. Search/sitemap
registration adds no article, feed event or duplicated page. A parser H1 prerequisite
was corrected in the temporary glossary projection. The full suite then exposed two
fixture gaps: the deliberately pre-article editorial fixture retained an inapplicable
current reader, and the isolated deployment fixture lacked its newly linked public
article/topic destinations and AGENTS source. The former now declares a synthetic
static pre-article route; the latter retains the complete registered public link
subgraph and source. No production validation, permission assertion or tested
rejection was relaxed. Focused portal tests passed 23/23, editorial/asset tests
passed 36/37 before the final link-graph fixture correction; the corrected deployment
case passed separately. Final full-suite verification remains required below.

M09 provides an enduring non-normative conceptual future-interface direction,
covering source authority, progressive disclosure, task selection, pinning,
currentness, permission, context size, duplication and possible Skill evaluation.
It is not a consumer implementation or committed schedule. AI Visibility 1.0.0
is unchanged; its validator and ten tests passed, with no collection, provider
call, accepted quantitative baseline or inferred improvement. FK221-D04–D06
record implementation/version dispositions within the authorized scope, not
invented human approvals.

### Final static review perspectives

These are internal review modes, not independent specialist validation or actual
model responses. The complete candidate was checked against all requested M10
quality items and all eight adversarial readings in the earlier table. Those
misreadings are high-impact authority/execution risks; the accepted opening,
diagram legends, scope, consumer duties and FAQ continue to address each trigger
in the registered reader. Recheck found no remaining claim that FinKore supplies
an engine, ledger, mandatory runtime, universal truth, certification or executable Skill.

| Perspective | Candidate assessment and bounded outcome |
| --- | --- |
| Software architect | The opening and side-reference diagrams distinguish technology selection from financial semantics. Illustrative stack profiles preserve application/infrastructure choices and existing responsibility ownership. |
| Financial engineer | Five-domain source links, exactness/failure-atomicity pointers and evaluation limits lead to owning clauses/cases; no calculated outcome, vector or financial API is introduced. |
| Domain specialist | Accounting, regulatory interpretation, independent audit, tax/FX/settlement and distributed behavior remain consumer/deferred responsibilities. Evidence is not silently promoted to obligations. |
| Coding agent | Static canonical artifacts, narrow glossary locators, source order and unavailable-Skill wording are extractable without hidden instructions or a vendor integration. Actual agent behavior was not evaluated. |
| Documentation reviewer | One canonical chapter owns eight profiles; related guides/publications are linked rather than rewritten. Metadata, RSS and source receipts preserve identity and actual-event boundaries. |
| First-time visitor | Home and README explain the route in familiar terms; the architecture opening provides practical use before the formal glossary. FAQ, native contents and adjacent diagram descriptions support staged reading. This is not a user study. |
| Maintainer | Existing generators, registry, exact-source receipt and finite link profile govern the route. No new dependency, service, workflow authority or normative verification dependency is introduced. |

### Search-intent assessment

Stack selection and financial SaaS architecture map to the missing-semantics
explanation and illustrative stacks, without prescribing a universal stack.
Domain-contract and knowledge-layer questions map to their definitions and source
map. Required financial rules and language independence map to the five domains,
source authority and consumer-owned implementation. Agent engineering maps to
its illustrative adoption flow, existing prompts and unavailable future interfaces.
Auditability maps to consumer responsibilities and approved applied reading.
The implementation guide, responsibilities, Agentic, original manuscripts and
About were reviewed for consistency; no normative or manuscript rewrite was needed.

### Local browser review

Chrome 146.0.7680.177 passed the generated architecture reader at 320, 390, 720,
768, 1280 and 1440 CSS pixels, device scale 1, desktop emulation. The 720-pixel
layout is a zoom approximation, not an actual browser-UI zoom test. It exposed
one H1, fourteen FAQ headings, four focusable diagrams, one reading block, one
canonical URL and no page-wide horizontal overflow. All main text remained with
page scripts disabled. Tab reached Skip to content, ArrowRight scrolled a focused
diagram by 40 px, and the native mobile contents opened via keyboard. Actual
script-enabled search found the Contract Layer definition fragment. Home/Core/
Evidence/About/Contributing/Releases passed another thirty route/viewport layout
checks (320/390/768/1280/1440). Desktop/mobile opening, Home CTA, Core reading
component and mobile diagram captures were visually inspected.

The temporary inspection helper required corrected selector quoting and a complete
Enter keypress event; these were inspection-helper defects, not public-page fixes.
Captures and observations stay under /tmp/finkore-221-final-captures and
/tmp/finkore-221-final-browser-observations.json. No real-device, audible screen-reader,
formal accessibility-conformance or field-performance result is claimed.

### Remote metadata suggestions

Reused the existing bounded metadata manifest. Its accepted 110-character
institutional description and twelve topics already include software-architecture,
specifications, domain-modeling and agentic-engineering; retain them as the first
recommendation rather than replace them with a technical-only description.
If a future review needs one more relevant topic, consider
specification-driven-development; do not add Skill/RAG/MCP/runtime/certification
labels for unavailable capabilities. A read-only public API request was unavailable
through the web tool, so no current Settings export or applied metadata is claimed.
The existing homepage remains the official destination. No remote edit was made;
the current request explicitly reserves remote changes for specific authorization.


## Integrated verification and publication preparation — 2026-12-09

The supported machine Node v24.15.0 was checked. Locked `npm ci --no-audit`
completed against the existing five-package lock graph. Final integrated
`npm run verify` passed all 235 tool tests, none skipped, plus architecture,
schemas/vectors, Agentic, documentation, traceability, reader synchronization,
licenses and whitespace. The five added tests cover exact chapter acceptance,
restricted reading selection, accessible/static reader identity, glossary discovery
and the finite page-specific external-reference boundary. Existing rejection tests
remain in force. Earlier temporary helper/parser and fixture failures were fixed
as documented; none remains in the integrated run.

Separate `metrics:test` passed 24 tests; `metrics:check` passed 64 indicators;
`website:content:check`, `editorial:check`, `engagement:check`, `experts:check`,
`learn:evidence:check` and `code-evidence:check` passed. AI Visibility method/query/
schema checks and all ten tests passed without a collection or provider call.
A fresh `npm run dependencies:audit` on 2026-12-09 returned zero vulnerabilities
for the five locked maintenance dependencies. Logs are temporary local artifacts,
not publication inputs or new evidence-collection records.

`website:build` regenerated the current asset version without CSS/asset changes.
The final inventory is 107 HTML files, including three existing compatibility
aliases: one CoreDoc reader, 64 document readers and 42 portal outputs are build
categories rather than indexable-page counts. The new route has one canonical URL,
WebPage identity and eight glossary search destinations. All 64 metric objects are
identical to the initial tree; only their derived provenance changed. Feed,
publication manifest, query/method/schema 1.0.0, original manuscripts, assets,
JavaScript, workflows, package/lock versions and normative directories are unchanged.

The complete editorial registry comparison found changes only to PUB-0004 and
PUB-0021 whole-file release-source hashes and PUB-0021's derived fingerprint.
Every byte of the previously published release sections is unchanged; original
human approval dates, original recorded receipts, publication instants and rights
remain. The dated mechanical maintenance explanation is in the decision log.
The accepted chapter body also remains identical to the reviewed local commit;
only its opening status changed under the explicit receipt.

### Three-run laboratory comparison

Used Chrome 146.0.7680.177, 390×844, device scale 1, desktop emulation, CPU 4×,
150 ms latency, 200000 bytes/s down and 93750 up, cold cache, no production
compression, through load/fonts plus 1350 ms. Baseline HTML/index comes from
`e194cdd` (unchanged from this delivery's initial Learn tree); current assets are
identical to that baseline. Alternated baseline/current order across three runs
for each affected family, plus three observations for the new route. This is a
matched local comparison, not a reconstruction of an AI Visibility baseline,
real-device result, field CWV or financial correctness measurement.

| Route / representative family | Baseline median LCP ms | Current median LCP ms | Baseline bytes | Current bytes | CLS change |
| --- | ---: | ---: | ---: | ---: | ---: |
| `index.html` | 1060 | 1080 | 2093867 | 2094191 | 0 |
| `about.html` | 1856 | 1864 | 331136 | 332529 | 0 |
| `core.html` | 3704 | 3712 | 685295 | 685737 | 0 |
| `contributing.html` | 2336 | 2340 | 425370 | 426676 | 0 |
| `search.html` | 876 | 876 | 959962 | 978757 | 0 |
| `architecture.html` | No prior route | 2456 | Not applicable | 452217 | Observed 0.001597 |

All five comparable families stayed inside the existing +10% LCP/transfer and
+0.02 CLS budgets. Static pages gained no JavaScript. New Architecture has zero
scripts; no before/after improvement is claimed for a previously absent route.
The initial temporary sampler mistakenly treated unrequested lazy images as broken;
that discarded attempt produced no accepted sample. The final sampler distinguishes
actual completed image failures from deferred loading. Raw final samples and summary
remain under /tmp/finkore-221-performance-raw.json and -summary.json. Native mobile
menu keyboard toggle/link focus also passed in the supplemental browser check.

### Significant-change assessment and final gate boundary

CoreDoc, all normative clauses/IDs, portable errors, conformance schemas/vectors/
traceability and Agentic descriptors are byte-for-byte unchanged from the initial
commit. No new conformance case, error, operation, safety metadata or consumer
migration is required. Repository generator/publication invariants did require the
narrow tool/test updates described above. README, institutional and maintenance
sources and generated current-facing readers now agree. No financial operation,
new source investigation, independent review, participant permission or adoption
was manufactured by these checks.

`npm run release:check` passed on /tmp/finkore-221-proposed-tree, an explicit
650-file disposable selection excluding this active plan and local state: 574 text
files and 7530 HTML links validated against unchanged Core target 2.1.0. Preserve
this reviewed plan in a coherent local commit, remove it and its empty directory,
then run locked install, ordinary verification and the stable-publication gate on
the actual final tree. Until that succeeds, M12.5's actual-tree portion and the
M13 final response remain open. No tag, release, merge, push or deployment is
performed or authorized by this local gate. The release-note entry stays Unreleased.
The ten-part M13 assessment belongs in the maintainer response, not a permanent
closure report. The future-interface direction is the next-decision input, not a
copied execution plan.
