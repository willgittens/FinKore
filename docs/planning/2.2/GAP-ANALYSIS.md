# Gap analysis and capability matrix

Classifications reflect inspected artifacts and dated live samples in the [assessment](CURRENT-STATE-ASSESSMENT.md). “Verified” means the stated structural/read-only scope only. Planning tasks remain open. No task recreates a complete existing feature merely to match the initial proposal.

| Capability / proposal | Classification | Evidence and consequence | Scoped work |
| --- | --- | --- | --- |
| Accepted initiative identity/visual design | Already implemented | README, positioning, Home, local design/assets and M01–M09 acceptance | Preserve; fix only stale metadata, M02-T002. |
| Current Core 2.1 / public release | Already implemented | Normative declaration, local tag and live GitHub release API | Preserve; do not change versions during planning. |
| Runtime implementation/runner/adapter | Obsolete/removed; blocked by architecture | Root instructions, consumer guidance and architecture checks | Never recreate; M05 boundaries. |
| Page metadata / canonical / language / OG | Already implemented; coverage improvement | All 98 parsed pages meet field checks | M02-T003 expands negative coverage; not 98 manual metadata tasks. |
| About metadata/social-alt identity | Partially implemented | Reader metadata still “shared contract”; common OG image-alt old slogan | M02-T002 uses accepted wording and existing asset. |
| XML sitemap/robots | Already implemented | Generated canonical route list, wildcard Allow, live 200 | M02 verification, not a new sitemap/robots build. |
| HTTPS and 404 | Implemented in sampled deployment | HTTP→HTTPS once on same host; genuine missing-route 404 | Preserve/recheck representative routes; not a TLS migration project. |
| Canonical-host redirect | Implemented differently | www 200 with correct non-www canonical; same sampled content | D004 now accepts non-www primary with WWW only as a permanent equivalent-path/query redirect; execution awaits the actual pre-change baseline and hosting checks. No asserted version skew. |
| Full crawler/index visibility | Dependent on external action | No verified-bot logs or authenticated webmaster inspection | M02-T005/T006; keep unknown states. |
| Search/training permission distinction | Partially documented | Wildcard Allow currently covers general bots | Document purpose; do not alter training controls. |
| Structured data | Partially implemented | WebSite/Article/Person microdata already exists | M02-T004 fills accurate properties/type gaps; JSON-LD is optional. |
| llms.txt | Missing; optional | No local file; live 404 | Extended M02-T007 only after value/permission decision, no ranking claim. |
| Source Markdown/JSON discovery | Already implemented differently | Source links, public manifests, conformance manifest, Agentic prose | Curated indexing may improve access; never replace canonical discovery. |
| IndexNow | Missing; optional/external | No integration | Future M02-T008 after demonstrated need/authorization. |
| Analytics | Intentionally absent | Privacy/template no analytics/cookies/storage | No default installation; console/log exports only if authorized. |
| Entity identity / sameAs | Partial | Approved founder and broad GitHub identity; no comprehensive entity model | M03-T002/M02-T004, only verified official relationships. |
| Glossary | Already implemented | spec/glossary and static reader | Link existing terms; optional explanatory aliases, no second normative glossary. |
| Topic taxonomy / reading paths | Already implemented with room to extend | 12 topics, knowledge inventory, editorial related reasons | Add applied contextual paths, not nine audience menus. |
| Applications | Missing as a distinct dimension | No approved applied-page source model/registry | Two-reader MVP; ten candidates dispositioned, M04. |
| Reference architecture | Partial | Implementation guide, consumer guide and PUB-0015 | One non-normative chapter; Financial Integrity Layer label pending. |
| Editorial lifecycle / approvals | Already implemented | Registry/schema/templates/receipts/fingerprints/isolated preview/corrections | Reuse; no replacement publishing system. |
| Flagship monetary/conformance themes | Already partly answered | PUB-0009/0010/0012/0015/0016 | Retain/link; fifteen-topic feasibility matrix in M06. |
| New audit/approval explanations | Missing focused articles | Defined spec sources and vectors exist | Two new MVP manuscripts with human approval, M06/M07. |
| Publication dates | Implemented deliberately as nullable | 13 of 14 public records have unknown original publication date | Do not backfill from Git/build/approval. Actual future event records only. |
| Current release in publication feed | Partial / concrete defect | PUB-0004 and validator hardcode 2.0.5; live feed omits published 2.1 | M07-T002 adds release support and preserves historical IDs/GUID. |
| Held Legacy derivatives | Blocked by permission | PUB-0011/PUB-0013 awaiting_permission/review | Exclude; no automatic release or new consent. |
| Traceability model | Already implemented at several valid layers | Collection/global/public/KI/conformance/editorial mappings | M08 adapter over allowlisted projection, not a second ontology. |
| Knowledge Explorer | Missing unified reader | Existing CoreDoc source cards/public links already work | Static linked-document MVP; interactive graph Future. |
| Financial checklist | Missing resource | Existing obligations/evidence can support questions | Static unscored MVP, M09. |
| Monetary/approval runtime demos | Blocked by current architecture | Financial execution not maintained; tooling domain-neutral | Future consumer scope proposal; correctness requirements recorded now. |
| Prompt Library | Already implemented; content depth partial | Four prompts, copy/manual/no-JS/race tests | Retain and add three source-checking prompts; no automatic model integration. |
| Human archive/founder narrative | Already implemented | Two interviews/report, accepted biographies/portfolio/cases | Targeted links; no obligatory biography rewrite or new credentials. |
| Financial software timeline | Missing; evidence/rights uncertain | Accounts exist without approved timeline/corroboration coverage | Extended feasibility; Future publication. |
| Distribution/review/adoption procedures | Already implemented; execution external | M09 packages and empty recorded event arrays | One conditional strategy; optional actual events, M12. |
| AI visibility baseline | Missing / external execution | No unbranded observations or provider cohort | Foundation method/access/actual baseline before public change, M13. |
| Test/CI/release gates | Already implemented | verify, separate metadata job, publication gate and controlled deployment | Targeted new feature regressions; no financial runner or network CI. |
| Accessibility/performance assurance | Partially verified historically | M07/M08 browser/lab review, no dedicated current automated browser gate | Focused new baseline/regression; field/CWV unknown. |
| Production workflow/security controls | Repository procedure present; remote state external | Environment/secret scope in workflow; selected plain FTP documented | Exact owner review at release; no config change during planning. |

## Significant deviations from the proposed milestones

Retain all 14 numbered milestones for discoverability, but split **M13 baseline** into an early Foundation branch and **M13 comparison** into post-delivery work. M14 does not wait for final visibility improvements; it hands off that observation. Dependencies are task-specific and acyclic.

Reduce M04 from ten required application pages to two; cap M06/M07 at two new articles rather than fifteen; reuse six approved articles and existing mature lifecycle. M05 is a non-normative chapter in current guidance rather than a new framework. M08 starts with static links and existing Search. M09 excludes financial runtime tools under current architecture and delivers an unscored checklist. M10 retains four prompts and adds three practical prompts. M11 primarily preserves/links existing accepted human knowledge. M12 extends existing M09 instead of creating another recognition/adoption registry. These are proposed scope choices awaiting D001–D003/D006 rather than silent strategic decisions.

No existing CI/generator/SEO system is replaced. No required EXTERNAL_SERVICE-only task is created: services have operational dependencies, while an accountable maintainer or hybrid owner must authorize and inspect their outcomes. No new normative financial behavior is included. Legitimate future defects would have a separate evidenced governance task, not a speculative requirement change now.


## M01 delta dispositions

No implementation/source drift from the inspected 2.1 commit was found. Existing capabilities and the About/release-discovery gaps remain. Complete local reachability/fragment checks now pass for 98/98 routes. Privacy’s generator-family annotation was corrected in the planning inventory. The new Search “pages” versus index-record unit mismatch maps to existing M03-T005/M02-T003 work; the measured large Home payload and CoreDoc local LCP map to M14-T002. No added task, normative change or M01 feature implementation is warranted. D001’s smaller release slice, D002 Applied knowledge label and D003 unnamed responsibility view are now actual accepted choices rather than outstanding strategic proposals.


## M02 local delta

The About/shared social wording gap and supported identity/article presentation gaps
are corrected locally. Nine new discovery regressions now cover the full registered
candidate tree through existing generator/check commands. All 98 routes and underlying
financial/publication source identities remain. The metrics tool refreshed only its
canonical source fingerprint after generator changes. No latest-release feed correction,
new publication, application page, JSON-LD exception, llms.txt, IndexNow, tracking,
training directive or host rewrite was implemented. Webmaster verification and live
crawler/host decisions remain incomplete rather than inferred from local HTML.
