# FK22-M02 — Technical SEO & AI Discoverability

**Status:** Local implementation complete on 2026-12-01: T001–T004 done. The maintainer waived the quantitative pre-change baseline on 2026-12-06; T005 has a repository-owned Hostinger redirect prepared and awaits the authorized M14 upload followed by actual live host verification; T006 is explicitly deferred by the maintainer and no longer gates implementation or M02 completion. Optional T007 and deferred T008 were not executed. This milestone is not fully complete.

## 1. Milestone identifier and title

`FK22-M02` — Technical SEO & AI Discoverability. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Improve technical discovery through accurate generated metadata, stable resources and verified host/crawler behavior.

## 3. Current-state evidence

All 98 local HTMLs have unique titles/descriptions, one canonical, `lang="en"` and Open Graph. `learn/sitemap.xml`, `learn/robots.txt`, RSS and JSON already exist. Microdata includes WebSite (35 pages), Article (6) and Person (1). See generators `build-learn-pages.js`, `build-learn-portal.js`, `render-editorial.js` and tests.

## 4. Problem statement

SEO foundations exist; coverage across all generators, old About/OG wording, release discovery and typed metadata need targeted improvements. Live crawler identity/access and webmaster accounts are unverified.

## 5. Scope

Generator metadata, semantic markup, host/crawler verification, webmaster procedures; optional documentation index/llms and IndexNow evaluation.

## 6. Explicit non-goals

No ranking guarantees, crawler-training permission changes, fabricated dates, rich-result entitlement, analytics installation or hosting changes during planning.

## 7. Dependencies

`FK22-M01-T001`, `FK22-M01-T004`, `FK22-M01-T005`, `FK22-M03-T001`, `FK22-M03-T002`, `FK22-M03-T003`, `FK22-M07-T001`, `FK22-M14-T005`, `FK22-M14-T006`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Accidental noindex; permissive scripts hidden in JSON-LD exceptions; date invention; ownerless verification tokens; loss of existing release GUID.

## 9. Implementation strategy and execution boundaries

Extend existing templates/tests. Preserve accurate microdata unless another serialization offers a justified benefit. Separate deterministic local checks from authorized network observations.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M02-T001

- [x] **Define the crawler and metadata contract for existing generators**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M01-T001, FK22-M01-T004

**Description:** Map all generator families to fields, indexability and crawler policies before editing templates.

**Motivation:** Full site coverage is broader than current portal-only metadata assertions.

**Current implementation evidence:** `build-learn-portal.test.js` checks portal canonicals and migration paths; robots is currently `User-agent: *` plus `Allow: /` and sitemap.

**Expected implementation:** Document required/optional page metadata, six crawler rows, HTML and header directives, truthful dates and a per-family structured-data decision using official sources linked in this milestone.

**Affected files/directories:** `docs/institutional/website/maintenance.md`, owning renderers/tests; read `learn/robots.txt`.

**Acceptance criteria:** Googlebot, Bingbot, OAI-SearchBot, GPTBot, Google-Extended and PerplexityBot have distinct purpose/policy/observation fields; current wildcard training-related behavior is recorded unchanged.

**Verification:** Inspect all families in `website-inventory.json`; consult official crawler documentation anew; compare generated robots and headers separately.

**Expected deliverables:** Metadata contract and crawler-access matrix with unknown states.

### FK22-M02-T002

- [x] **Correct stale reader and social-preview wording**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M02-T001, FK22-M03-T001

**Description:** Align About reader metadata and shared image alternative wording with the accepted initiative description.

**Motivation:** An accurate body can still be presented using outdated search/social descriptions.

**Current implementation evidence:** `LEARN_PAGES` in `build-learn-pages.js` calls About a shared contract; shared OG image alt says “Define once. Build many times.” while Home uses the accepted investigation framing.

**Expected implementation:** Change the owning bounded metadata strings, retain accepted brand artwork and About URL, regenerate deterministically and inspect the preview text.

**Affected files/directories:** `docs/tools/build-learn-pages.js`, shared OG helper, `learn/about.html` and regenerated affected readers.

**Acceptance criteria:** About metadata describes the initiative and Core role accurately; no new branding claim or route; root README body remains consistent.

**Verification:** `npm run website:build`; `npm run verify`; compare all resulting metadata and image-alt text with visible accepted copy.

**Expected deliverables:** Corrected generated descriptions/social metadata.

### FK22-M02-T003

- [x] **Extend SEO regressions across the complete public tree**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M02-T001

**Description:** Add negative-fixture checks to existing maintenance tools for all registered outputs, rather than introduce a separate SEO service.

**Motivation:** Existing checks should reject an omitted canonical, rogue route or unexpected noindex before deployment.

**Current implementation evidence:** `build-learn-portal.js` generates sitemap/robots; existing tests cover migration and portal metadata, while reader tests cover separate renderers.

**Expected implementation:** Check unique nonempty titles/descriptions, one correct canonical, language, OG, approved routes, sitemap parity, robots syntax, headers where locally declared, internal fragments/orphans and restricted-output exclusion. Do not require dynamic query variants or private drafts in sitemap.

**Affected files/directories:** `docs/tools/test/build-learn-portal.test.js`, reader/editorial tests and owning validators; `package.json` only if a justified domain-neutral check needs wiring.

**Acceptance criteria:** Mutated fixtures missing metadata, broken schema, invalid robots, unexpected noindex and unregistered public outputs fail; present 98-route baseline passes; future additions are registry-driven.

**Verification:** `npm run verify`; run focused Node tests while implementing. Live X-Robots-Tag and CDN rules stay in external checks.

**Expected deliverables:** Complete generator regression coverage and documented SEO checks.

### FK22-M02-T004

- [x] **Complete accurate entity and content structured data**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M02-T001, FK22-M03-T002, FK22-M07-T001

**Description:** Improve existing microdata only where visible content and stable identity support it.

**Motivation:** Existing WebSite/Article/Person scopes are partial and do not yet provide a complete entity/breadcrumb model.

**Current implementation evidence:** `render-editorial.js` already emits Article microdata; `build-learn-portal.js` emits WebSite and founder Person. No JSON-LD script exists.

**Expected implementation:** Use the type matrix below; add accurate Organization/WebSite/Person identity, article author/date metadata and visible breadcrumbs, retaining null dates and correction status. Evaluate TechArticle per page. Escape all values. Keep JSON-LD optional with exact inert-data validation if selected.

**Affected files/directories:** `docs/tools/render-editorial.js`, shared renderers, `check-release-content.js` only for an explicitly reviewed serialization/profile change; corresponding tests.

**Acceptance criteria:** Every emitted property matches visible approved content; no Organization legal status, review ratings, credentials or unsupported sameAs. Malformed markup and executable payload fixtures fail.

**Verification:** `npm run verify`; inspect representative rendered items with Schema.org validator; distinguish schema validity from search feature eligibility.

**Expected deliverables:** Accurate typed metadata with local regression fixtures.

### FK22-M02-T005

- [ ] **Resolve hostname and live crawler-access decisions under accepted scope**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** blocked_external
**Dependencies:** FK22-M02-T001, FK22-M14-T005

**Description:** Maintainer decides whether to retain canonical consolidation or authorize a host redirect; inspect actual crawler access and any WAF/CDN restrictions.

**Motivation:** Two HTTPS hosts currently serve identical content. Canonicalization exists; redirects are a policy choice requiring hosting support, not an assumed defect.

**Current implementation evidence:** HTTP redirects once to HTTPS on the same host; HTTPS www remains 200 with canonical to non-www; a deliberately missing route returns 404.

**Expected implementation:** D004 hostname direction is accepted: non-www is primary and WWW is retained only for a permanent equivalent-path/query redirect. Under the accepted current-delivery baseline waiver and maintainer-reported repository/server parity, the existing Actions delivery uploads the prepared learn/.htaccess; Codex then verifies paths/query preservation, TLS, no loops and missing-route 404. Hosting absence was reported, not remotely inspected. Follow the enduring discovery checklist. Keep current training directives unchanged; do not ask for the accepted hostname choice again or claim the pending redirect exists.

**Affected files/directories:** Existing website maintenance guidance; hosting controls external; no deployment-workflow change assumed.

**Acceptance criteria:** One documented consolidation policy is implemented and sampled; verified crawler access distinguishes robots permission, ordinary UA probes, provider IP evidence and authenticated URL inspection. Unknown actual bot access is not labeled verified.

**Verification:** GET both schemes/hosts and representative deep paths; inspect TLS, Location, status, canonical, headers, robots and available verified logs; do not bypass protections.

**Expected deliverables:** Host-policy disposition and dated live crawler evidence or explicit unknowns.

### FK22-M02-T006

- [ ] **Set up owner-verified webmaster inspection**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** S  
**Owner:** MAINTAINER  
**Status:** deferred  
**Dependencies:** FK22-M01-T005, FK22-M02-T001

**Description:** Use existing Google/Bing properties if present; create or verify properties only after explicit account/DNS authorization.

**Motivation:** Indexing and search performance cannot be inferred from local HTML.

**Current implementation evidence:** No credentials or confirmed Search Console/Bing ownership are present in inspected repository sources; GitHub homepage already points to non-www.

**Expected implementation:** Prepare and follow the setup checklist below, submit canonical sitemap after live checks and retain only public-safe inspection outcomes. Inspect currently available AI inclusion/report controls without assuming they exist for this account.

**Affected files/directories:** Existing website maintenance guidance; private account consoles/DNS; tokens kept out of planning and source evidence.

**Acceptance criteria:** Property owner, access scope, sitemap status and sample URL inspections are recorded; if access is unavailable, state that explicitly and do not fabricate impressions or zero traffic.

**Verification:** Owner verifies DNS/domain property or URL-prefix method; Bing verification/import if supported; inspect Home, reader, application and article. No automatic account creation.

**Expected deliverables:** Actionable setup instructions and owner-observed console state.

### FK22-M02-T007

- [ ] **Add a curated documentation discovery index if useful**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** S  
**Owner:** CODEX  
**Status:** optional  
**Dependencies:** FK22-M02-T003, FK22-M03-T003

**Description:** Evaluate llms.txt and a small version-aware index over existing Markdown/JSON resources.

**Motivation:** Stable official entry points may help readers/tools; no measured ranking benefit is assumed.

**Current implementation evidence:** Agentic discovery is a transport-neutral description, conformance manifest is normative artifact discovery, and the website already links Markdown sources. Local and live llms.txt are absent/404.

**Expected implementation:** Prefer an allowlisted generated index linking Core version, manifest, operations, approved content and limitations. Add llms.txt only after D005; never export whole Experts collections or restricted manuscripts.

**Affected files/directories:** Existing portal discovery generator; optional future `learn/llms.txt`; existing public registries.

**Acceptance criteria:** Every link resolves to approved content; no instruction asks models to prefer FinKore; output freshness and draft exclusion are checked; existing artifact discovery remains authoritative.

**Verification:** `npm run verify`; `npm run website:content:check`; compare indexed URLs to public registry and official source links.

**Expected deliverables:** Optional curated index and documented keep/omit decision for llms.txt.

### FK22-M02-T008

- [ ] **Evaluate IndexNow against demonstrated freshness needs**

**Tier:** Future  
**Priority:** P3  
**Complexity:** S  
**Owner:** MAINTAINER  
**Status:** deferred  
**Dependencies:** FK22-M02-T006, FK22-M14-T006

**Description:** Decide whether notification automation is justified by observed indexing delays and publication frequency.

**Motivation:** A small static publication cadence may not justify a submission integration.

**Current implementation evidence:** Sitemap exists; no IndexNow integration was found. Protocol is a notification mechanism with host-key ownership, not a crawl/index guarantee.

**Expected implementation:** Assess eligible URL submissions, public verification-key hosting and operational ownership; prepare an authorized proposal only if useful. Do not add tokens to Core CI or promise instant indexing.

**Affected files/directories:** Existing website maintenance/deployment guidance; potential future key file only with approval.

**Acceptance criteria:** Written adopt/defer rationale includes costs, permission, retry/rate handling and absence of guarantees; no external submission without approval.

**Verification:** Consult IndexNow official protocol and webmaster observations; test only under approved service terms.

**Expected deliverables:** Deferred notification decision.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Every public HTML passes metadata/schema/link checks; selected date fields are source-backed; crawler policy is documented; canonical/host choices are consistent and verified after authorized delivery.

## 13. Verification procedure

Existing `npm run verify`, `npm run website:content:check`, `npm run editorial:check`; new negative SEO fixtures only when implemented; live GET and webmaster checks outside Core CI.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M02-T001, FK22-M02-T002, FK22-M02-T003, FK22-M02-T004, FK22-M02-T005. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Maintainer decides canonical-host policy, account setup, optional llms/IndexNow and any future training-policy change. No repeat approval for accepted identity.

## 16. Deferred work

IndexNow automation, wholesale JSON-LD migration and traffic analytics.

Non-mandatory task IDs: FK22-M02-T006, FK22-M02-T007, FK22-M02-T008. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**L** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Technical discovery decisions

| Area | Existing baseline | Planned decision / requirement |
| --- | --- | --- |
| URLs/indexability | Non-www canonical, explicit `.html` paths, root/index alias; all registered routes in sitemap | Keep paths/fragments. Root/index and www duplicates already consolidate by canonical; do not claim redirection exists. Inspect HTTP header directives as well as HTML. No pagination exists; add none without need. |
| Metadata | Unique titles/descriptions and social tags on 98 pages | Extend complete-generator negative checks and correct specific obsolete descriptions; preserve source-backed version/author/date distinctions. |
| Structured data | WebSite, Article and Person microdata already present | Organization describes the initiative without claiming legal incorporation; retain WebSite and verified Person; Article/TechArticle only for visible appropriate content; BreadcrumbList mirrors visible paths. |
| Optional types | No required Dataset/SoftwareSourceCode/DefinedTerm schema | Dataset only for a public described dataset with rights/version/provenance; SoftwareSourceCode only describes actual source maintenance artifacts, never an installable financial product; DefinedTerm/DefinedTermSet only exposes existing visible definitions. Defer absent use cases. |
| Serialization | No JSON-LD script today | Microdata remains valid. A migration is optional; if selected, permit exact inert `application/ld+json` data only, with escaping and executable-script negative fixtures. Never broaden arbitrary scripts. |
| Discovery | Source Markdown links, public JSON, conformance manifest, Agentic docs | Keep each existing owner. Optional curated index/llms uses approved selections; no training or ranking implication. |
| Search access vs training | Wildcard Allow applies generally; no purpose-specific directives | Separate purpose, intended permission, generated directive, observed HTTP, verified-bot evidence and last check. Preserve current training-related permissions in 2.2 absent a new explicit decision. |

### Crawler accessibility matrix to maintain

| Agent/control | Purpose to verify from current primary docs | Repository permission | Live verified-provider access |
| --- | --- | --- | --- |
| Googlebot | Google Search crawling | Allowed by wildcard | Unknown; an ordinary HTTP request is not a bot verification. |
| Bingbot | Bing search crawling | Allowed by wildcard | Unknown; use owner console and verified logs when available. |
| OAI-SearchBot | OpenAI search discovery | Allowed by wildcard | Unknown; separate from training and user-triggered fetches. |
| GPTBot | OpenAI foundation-model training crawler | No specific block; wildcard currently allows | Unknown; preserve policy rather than silently changing it. |
| Google-Extended | Separate Google product control, with scope checked at execution | No specific block; wildcard currently allows | Unknown; do not treat as Googlebot or assume it controls Google Search. |
| PerplexityBot | Perplexity search discovery as described by its operator | Allowed by wildcard | Unknown; identity/allowlist observations remain external. |

Google/Bing/OpenAI public policies support technical eligibility and useful source-backed content, not guaranteed ranking/citation. Google documentation retrieved through two routes showed different update-era wording; recheck current official instructions and the actual account controls when executing rather than assume a console feature. OpenAI documents separate search and training crawler controls. Schema vocabulary validity is separate from search-engine rich-result eligibility.

Primary references consulted 2026-12-01: [Google AI features](https://developers.google.com/search/docs/appearance/ai-features), [Google newer AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [canonical consolidation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Bing webmaster guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a), [Schema.org TechArticle](https://schema.org/TechArticle), [IndexNow protocol](https://www.indexnow.org/documentation), [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). These are mutable external policies; verify again at execution.

### Webmaster setup procedure

MAINTAINER first checks whether existing Google/Bing properties and verification exist. Prefer owner-managed domain verification when appropriate; DNS/TXT changes need the exact owner-authorized value. Otherwise choose a supported URL-prefix method without changing hosting architecture just to verify ownership. Keep credentials/verification receipts private; public verification files only when explicitly selected. Verify the canonical property and relevant host variants, submit the existing canonical sitemap, inspect Home/technical/application/article URLs and review coverage/canonical selection. Record actual console filters, reporting scope, query/date ranges and unavailable data; no predicted traffic. Inspect current AI inclusion controls if offered. Never add analytics merely because a console is available. EXTERNAL_SERVICE processes submissions; MAINTAINER owns credentials/actions; CODEX can prepare instructions and interpret authorized public-safe exports. IndexNow remains Future and cannot replace owner verification or guarantee indexing.

## M02 execution and handoff — 2026-12-01

The maintainer requested M02 execution. Local Foundation/MVP work is complete for four
of five current mandatory tasks. No hosting action, property creation/submission, crawler-policy
change, provider benchmark, new article approval or production deployment occurred.

| Task | Actual result / remaining condition |
| --- | --- |
| FK22-M02-T001 | Enduring metadata/generator contract, six-row purpose/policy/observation matrix, date/identity rules, technical limits and owner setup checklist delivered in `docs/institutional/website/discovery.md`; maintenance guidance links it. Operator sources revisited; Bing help returned a JS shell, explicitly qualified. Robots remains byte-identical. |
| FK22-M02-T002 | About title/description and shared sharing-image alternative wording aligned to already accepted identity through owning templates; all affected readers regenerated deterministically; original artwork, routes, body sources and financial behavior retained. |
| FK22-M02-T003 | New domain-neutral `learn-discovery.js` validates all 98 registered candidate HTML pages before writes/check success: unique metadata/canonical/language/social fields, typed microdata subset, current robots policy, sitemap parity, HTML/fragment links, reachability and no unexpected HTML outputs. Nine adversarial maintenance tests plus existing source/permission/profile checks; no new dependency, network CI call, provider secret or planning dependency. |
| FK22-M02-T004 | Stable WebSite/initiative Organization/founder Person identities use existing accepted visible facts/official links. Current Article author is the existing FinKore editorial identity; source credit is preserved. Six public articles have visible typed ordered breadcrumbs and article sharing type. Unknown publication/revision dates remain absent/null. No JSON-LD script exception, fake credential/legal status/review, Dataset or financial SoftwareSourceCode claim added. Local supported-subset validation is not full Schema.org/rich-result certification; external URL validation follows separately authorized public delivery. |
| FK22-M02-T005 | D004 hostname direction accepted: non-www primary, WWW only for a permanent equivalent-path/query redirect. Actual host execution remains blocked by M13 baseline T005 and pending hosting checks; no host/WAF/DNS/training-policy change occurred. Current canonical-only observation is retained, not upgraded into a deployed redirect or verified-bot access. |
| FK22-M02-T006 | Maintainer explicitly answered “Ainda não tenho propriedades verificadas” in this conversation. Concrete Google/Bing setup and safe receipt/inspection procedure delivered; actual verification/submission/inspection is still pending human account/DNS action. No unavailable data reported as zero. |

Necessary read-only prerequisites were completed in their owning scope: M03-T001's
15-territory/source/topic crosswalk, M03-T002's accepted-identity map and M07-T001's
all-16-record date/author/approval inventory. They are documented in the enduring
website discovery guide and existing editorial maintenance guidance. No other M03/M07
task, new primary navigation, glossary, release-feed correction or publication was
implemented by this prerequisite work.

The existing metrics check required its canonical source fingerprint to follow the
changed generator bytes. `npm run metrics:build` refreshed the same 64 indicator outputs
through the accepted workflow; metric values/definitions, history, review dates and
source permissions were not changed. The new fingerprint is `2e139836afe7`. Reader
regeneration retained the current CSS UUID. No schema/format/Core version was bumped.

Browser review sampled About, initiative, founder and article at 390/1440 CSS pixels
(eight observations): no page overflow or JavaScript exception; DOM inspection confirmed
current title/canonical, typed identities/authors, article breadcrumb links and absent
unknown dates. Actual generated previews were inspected; this is not a new field,
assistive-user or full accessibility audit. Screenshots/drivers remain temporary.

Validation evidence is summarized after the complete local gate below. The first
full suite exposed an existing build-fixture copy list missing the new validator;
that fixture was updated rather than weakening checks. A standalone sandbox fixture
run also lacked subprocess permission; the final full gate uses the existing permitted
verification environment. No active-plan file is required by public generation or CI.

**Final local checks:** supported Node 24.15.0 and unchanged-lockfile installation;
`npm run verify` passed **193/193 maintenance-tool tests** (nine new discovery tests)
plus architecture, conformance artifact structure/traceability, Agentic consistency,
documentation links, generated-reader synchronization and license checks. The corrected
full-build fixture includes the new validator. Final non-writing metrics, selected
website-source freshness, editorial, evidence and engagement checks passed. Planning
metadata/IDs/dependencies/status parity and documentation links passed after handoff
updates. No financial operation or external conformance was executed. No fresh dependency
advisory query was needed for this unchanged-dependency task. No stable-publication gate
or deployed URL validation is claimed for a checkout that retains active plans.


## Maintainer deferral — 2026-12-01

The maintainer explicitly stated that Search Console/Bing verification can wait and
does not change implementation (point 2 of the conversation reply). T006 is therefore
Extended/P2/deferred, remains unexecuted and does not gate M02, candidate assembly or
release. The M14-T001 dependency on T006 is removed. Existing setup instructions and
all credential/ownership/observation requirements remain for when the task is selected.
Nothing is marked verified or done, and no account, token, DNS or production change is
authorized by deferral. M02 now has five mandatory tasks: T001–T004 are done; T005 still
awaits the actual M13 initial baseline and resulting host/crawler disposition. This
decision does not waive, perform or alter that measurement requirement.

## Hostinger mechanism identified — 2026-12-07

The maintainer reported Hostinger shared hosting. The enduring discovery guide
now contains a concrete `.htaccess` integration proposal, provider/Apache primary
references, backup and live-verification procedure. The current live `.htaccess`
contents/absence and competing HTTPS/redirect rule order still require inspection.
No runtime configuration was added to `learn/`, upload/hosting mutation performed,
or successful WWW redirect claimed. T005 remains blocked on that actual external
integration/verification, without reopening hostname choice or the waived AI gate.

## Repository-owned redirect preparation — 2026-12-07

The maintainer stated that a file absent from `learn/` is absent from the host
because hosting content is delivered by the existing Actions script. On that
reported basis, `learn/.htaccess` now contains only the approved WWW → non-www
HTTPS redirect. No other host/runtime behavior is selected. Actual remote absence
and a successful redirect are not inferred. The workflow already includes tracked
dotfiles and is unchanged. Exact delivery must commit/include the new file.

T005 now depends on M14-T005 upload and stays unfinished until real host checks
pass. M14-T004 no longer waits for a redirect that activates only during upload;
M14-T006 now explicitly waits for T005. Verification remains required before
claiming availability. Rollback must restore the original or remove the managed
block/file, since re-upload does not delete it.
