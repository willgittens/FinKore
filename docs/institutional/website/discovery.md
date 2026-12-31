# Technical discovery and metadata maintenance

This non-normative website contract owns generated discovery metadata, not financial
behavior, evidence acceptance or source permissions. It preserves the accepted
initiative identity, existing URLs, local assets and editorial lifecycle. Technical
eligibility, schema validity, indexing, ranking and AI citation are distinct; no
ranking, model-training, recommendation or citation outcome is promised.

## Generator contract and verification

`build-learn-coredoc.js` renders CoreDoc; `build-learn-pages.js` renders explicitly
registered Markdown readers; `build-learn-portal.js` renders the selected portal,
Privacy, public articles and populated topics. The portal's final validation joins
those candidates with the registered readers before writes. The route set comes
from existing reader/portal/editorial declarations, not from a new discovery manifest
or the active planning directory. Generated output stays under `learn/`.

Every registered public HTML page must have one nonempty, unique title and description,
exactly one non-www HTTPS canonical, `lang="en"`, matching Open Graph title/description/URL,
a sharing image with descriptive alternative text, and Twitter card/title/description.
Home canonicalizes to `https://finkore.dev/`; other existing routes retain their `.html`
paths and fragments. The root/index alias and www canonical signals are not HTTP
redirect claims. There is no pagination requirement for the current unpaginated site.
The sitemap contains exactly eligible implemented routes once each. Public HTML must
be reachable within three links from Home. Internal HTML paths and fragments
resolve. Only Founder and Initiative redirect to About. Governance, Roadmap and
the Expert Reviewer Program use their own URLs. Search uses their project
descriptions so fictional exercises do not compete with financial references.
Generation rejects unregistered HTML, nested rogue outputs and articles on
permission hold.

`docs/tools/learn-discovery.js` validates the complete candidate tree during ordinary
portal generation and check mode. It is a domain-neutral, offline module, not a
financial implementation or external SEO service. Its parser supports this repository's
generated metadata/microdata subset; it is not a general HTML conformance checker or
a complete Schema.org vocabulary validator. Existing source selection, content hashes,
editorial receipts and exact script/interaction profiles remain independently enforced.
JSON-LD and new scripts are not enabled by these changes. No provider call, credential,
optional Experts catalog or browser dependency enters Core verification.

From the repository root, with the supported Node toolchain:

```bash
npm run website:build
npm run learn:check
npm run verify
npm run website:content:check
npm run editorial:check
```

Negative fixtures cover all current generator families, missing/duplicate metadata,
wrong origin/language, unexpected noindex, changed robots policy, sitemap mismatch,
unregistered/restricted routes, broken fragments, orphan routes, malformed typed
identity/authors/dates, duplicate recommendation blocks and escaped payloads. Normal generation
validates candidates before writes; check mode also detects stale committed output.
Header directives at the host/CDN remain a separate live inspection. The local preview
sets content type/length, no-store and nosniff; it does not simulate production headers,
compression, WAF rules or indexing. No local production-header file is introduced.

## Reading hierarchy and contextual discovery

Breadcrumb navigation and its BreadcrumbList microdata were removed at the
maintainer's request on 2026-12-06. Shared primary navigation, source-specific
indexes, collection return links, contextual recommendations and original fragments
retain discovery paths. Canonical and Article/Organization/Person metadata remain;
no hidden breadcrumb replacement is emitted.

Core and Research & Evidence expose contextual **Applied knowledge**
reading paths without adding a primary menu. Publications retains its complete
publication index without a recommended-reading block. They link approved guide readers
PUB-0017/PUB-0018, complementary PUB-0012/PUB-0015/PUB-0016 and the separately
approved responsibility chapter. The existing public editorial filter and source
checks remain authoritative. The two applied routes are explicitly registered;
unapproved guide bodies remain excluded. The Explorer link
appears only when its `knowledge.html` route is explicitly registered and generated.
No empty planned route is linked or added to the sitemap. See the accepted
[source and approval model](README.md#applied-knowledge-model).

An unqueried Search arrival keeps the collection directory in place while the
index loads. Results appear for URL queries/filters or an explicit input, filter
change or submit; a request made during loading is honored when the index is ready.
An explicit empty submit can browse the first 40 records without making the initial
page insert them automatically.

The generated local search index uses schema `1.1.0`, separately from project,
Core and conformance versions. Each record retains `title`, `excerpt`, `collection`,
`href` and declared `keywords`, and adds `headings` and `identifiers` string arrays
plus a `content` string. Headings include registered reader labels and rendered
headings. Body paragraphs belong to `content`; glossary and About subsection bodies
are not declared keywords. Page content retains the existing bounded excerpt (and
the complete About text); specific requirement/rule records carry their canonical
clauses. The client also reads the earlier `1.0.0` shape during a static update;
missing extended fields then have empty defaults. Malformed fields or unsupported
versions yield the existing unavailable state.

Search normalizes case, diacritics and whitespace once when loading records,
preserves technical punctuation, and matches all query terms across indexed fields.
Partial terms remain supported. Results rank by exact defining identifier, exact
title, complete title phrase, exact heading and heading phrase, title-token coverage and specificity,
then excerpt/declared-keyword relevance and general body relevance. A long body or
repeated terms cannot outweigh a higher-priority field. Equal relevance sorts by
normalized title, then href, with no route, collection or person-specific boosts.
Explicit empty queries use that deterministic title/href order.

Only source-derived definitions receive `identifiers`: specification clauses link
to their existing requirement fragments, and CoreDoc rules link to their native
rule fragments. Incidental identifiers in page text remain ordinary keywords.
The eight architectural glossary entries retain their exact canonical headings
and existing deep links. These records aid discovery; they neither change source
authority nor become new financial requirements. Ranking is internal navigation,
not an observation of external search or AI visibility. The existing single
search script, safe text rendering, collection filter and forty-result display
limit remain in place.

Search counts matching index records as **results**, including page and section
destinations. It does not label the record count as distinct public pages. Its static
collection links remain the no-JavaScript fallback; missing data is still an unavailable
search rather than a zero-result observation. No new scripts, tracking or taxonomy
are introduced by contextual discovery.

Local discovery tests check absent breadcrumbs, at most one recommendation block,
the existing public graph's maximum three-link distance from Home and exclusion of
unimplemented guide/Explorer destinations. Future routes and new prompts need the
owning milestone's validation plus the final audience walkthrough; the current graph
test is not a claim that those future journeys already exist.

## Date, author and typed-identity architecture

The approved `architecture.html` documentation reader uses the existing microdata
mechanism with [WebPage](https://schema.org/WebPage), page name and canonical URL.
The page opens with an illustrated architecture introduction and keeps the complete
reference in a native disclosure. Direct fragment links reach the reference and
glossary without a page script. No article author, publication date, review credential, JSON-LD script
or BreadcrumbList is invented. The bounded discovery validator now also checks
WebPage name/URL presence; this is not full Schema.org validation or proof of indexing.

The route enters search and sitemap through explicit document registration;
its eight glossary entries also have source-derived section results. Home,
Core, Research & Evidence and the README supply contextual discovery. Chapter
headings naturally cover architecture, domain obligations, language independence,
knowledge dependencies, AI-assisted engineering and auditability; no hidden model
instructions or duplicated keyword pages are emitted. RSS and the public publication
manifest change only for actual eligible publication records, not this new chapter.

The [future-interface direction](../knowledge-foundation.md#evaluation-and-visibility-remain-separate)
assesses the existing AI Visibility question coverage. Protocol/query/schema 1.0.0
and all prior denominators remain unchanged; no new query set, observation, accepted
quantitative baseline or performance/visibility improvement is claimed. The earlier
bounded waiver is preserved with its original scope. Later studies retain their
own prospective conditions and authorization.

Publication and revision dates come only from canonical registry events. Approval,
source reading, review, Git commit, server modification and build dates cannot fill an
unknown publication date. Do not refresh source receipts or independent-validation
states to satisfy metadata checks. Original authors and attributed source contributors
remain separate from FinKore's editorial responsibility.

| Visible entity/content | Stable identity and supported properties | Authority / limits |
| --- | --- | --- |
| FinKore initiative | `https://finkore.dev/#initiative`; Organization name, official URL and official repository identity | Accepted positioning and M01 public repository observation. Organization describes the initiative; no incorporation, staff, accreditation, address or certification inferred. |
| Website | `https://finkore.dev/#website`; WebSite name and root URL | Shared portal identity; page canonical remains page-specific. No invented site-search service or action schema. |
| Founder | `https://finkore.dev/founder.html#person`; Person name, profile URL and existing approved LinkedIn sameAs | Accepted founder evidence register, communication assets and existing visible link. No new biography, credential or institutional relationship. |
| Current editorial articles | Canonical article URL plus `#article`; Article headline, description, actual typed FinKore editorial author, source-backed visible dates when present | Existing approved registry author is FinKore. Outside source credit stays visible in its original role; it is not silently made a coauthor. New author identities need an explicit appropriate type/owner mapping. |

Microdata is retained. Article social previews use `og:type="article"`; other current
pages retain website previews. TechArticle is optional and is not required for all
technical text. Dataset/SoftwareSourceCode/DefinedTerm/DefinedTermSet are deferred until
a real visible public resource warrants them: existing artifacts remain discoverable
through their own Markdown/JSON manifests without additional schema types. In
particular, SoftwareSourceCode must never imply an installable financial implementation.
Existing glossary definitions remain canonical; no SEO vocabulary is added to `/spec`.

The entity map reuses the accepted institutional description and the actual official
repository/profile links; it does not perform new personal-source validation. The
source owners are `positioning.md`, the founder register/accepted communication assets,
root README, existing public registries and their original permissions. Keep other
personal or contributor profiles absent unless their exact use is authorized.

## Semantic territory crosswalk

This is a non-normative discovery crosswalk to the existing inventory/topics, not a
second evidence catalog, new financial terminology or measured keyword-volume dataset.
Current source and article identities win over search phrasing. Each entry below was
reconciled during 2026-12-01 M02 prerequisite work; an application page mentioned as
future does not yet exist or imply adoption.

| Reader question/territory | Current source and existing discovery route | Coverage boundary |
| --- | --- | --- |
| Financial software auditability | CoreDoc, `spec/audit/`; financial-history/controls topics | Logical evidence/control obligations, not an audit or compliance certification. |
| Financial integrity | Five Core domains, conventions and CoreDoc | Broad entry concept; no universal correctness or maturity score. |
| Financial software specifications | `spec/README.md`, conventions; Core/specification readers | Already available; no implementation/runtime implied. |
| Financial SaaS architecture | Implementation guide, PUB-0015; architecture topic | Illustrative consumer boundaries; full SaaS security/persistence/accounting outside scope. |
| Financial conformance testing | Consumer guide, manifest/traceability, PUB-0016; conformance topic | Acceptance data and consumer evidence; repository executes no financial conformance. |
| Financial business rules | CoreDoc and explicit evidence collections/methodology | Investigation does not accept a requirement; source observation is not universal correctness. |
| Monetary precision | Money arithmetic/rounding, PUB-0010/0012; rounding/Money topics | Exact decimals and explicit policies; no universal currency-wide calculation quantum. |
| Monetary allocation | Allocation spec, CE-FINDING-0001/PUB-0009; allocation topic | Conservation and residual recipient policy are distinct; no blanket library verdict. |
| Financial approval integrity | Approval validity/decisions/conditions; financial-controls/state topics | Declared relevant facts and explicit evaluation context; not universal authorization. |
| Financial audit trails | Audit events/append-only/relationships; financial-history topic | Preserved logical history, not prescribed cryptographic proof or distributed ordering. |
| Financial workflows | Workflow states/guards/conflicts; financial-state topic | Defined transitions and rejection; no distributed orchestration/locking promise. |
| Financial domain modeling | Entities and existing glossary | Reusable primitives, not standardized invoice/expense/ledger models. |
| Financial AI agents | Agentic safety/effects/operations; implementation guidance | Canonical contract and consumer-owned execution; no agent service or privilege bypass. |
| Financial legacy modernization | Original approved Legacy interviews; legacy topic | Attributed experience; held derivatives retain their permission boundaries. |
| Financial software verification | Manifest/traceability/consumer guide; verification topic | Artifact checks and bounded consumer evidence, not exhaustive financial validation. |

Developers can reach exact clauses/cases; architects/CTOs and product teams can reach
consumer boundaries; auditors/financial specialists can inspect evidence/limits;
researchers can inspect original sources/method/negative findings; legacy practitioners
can read original accounts; AI-assisted teams can inspect operations/effects and source
checking. These are intended routes, not an external audience-study result. Use existing
12 topic readers, collection search, editorial related reasons and the existing glossary.
The accepted future contextual label is Applied knowledge; this metadata work neither
creates its pages nor restructures primary navigation. Expanded internal-link/journey
implementation remains in its owning later tasks.

## Crawler policy and observations

The generated policy remains exactly:

```text
User-agent: *
Allow: /
Sitemap: https://finkore.dev/sitemap.xml
```

No training-related permission is changed. Each row distinguishes intended policy,
robots permission, ordinary HTTP observations, verified operator access and owner-console
index state. The M01 direct GET sample on 2026-12-01 found current matching content,
working robots/sitemap/feed and no sampled X-Robots-Tag. It did not authenticate any
crawler, inspect CDN/WAF/logs, or demonstrate search indexing.

| Agent/control | Purpose / source | Generated permission | Verified bot/WAF passage | Owner console/index state |
| --- | --- | --- | --- | --- |
| Googlebot | Google Search crawling; [Google crawler documentation](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers) | Wildcard Allow, unchanged | Unknown; ordinary GET is not verified Googlebot | Unavailable: maintainer has no verified property yet. |
| Bingbot | Bing search crawling; [Bing crawler documentation](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) | Wildcard Allow, unchanged | Unknown | Unavailable: no verified property yet; documentation route required JS in this session. |
| OAI-SearchBot | OpenAI search discovery; [operator documentation](https://developers.openai.com/api/docs/bots) | Wildcard Allow, unchanged | Unknown; operator IP guidance must be checked at actual inspection | No authenticated search/index observation. |
| GPTBot | OpenAI foundation-model training crawler; same operator documentation | No specific block; wildcard remains unchanged | Unknown | Search permission and training permission are independent decisions. |
| Google-Extended | Separate Google product token; [current operator documentation](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) | No specific block; wildcard remains unchanged | Unknown; this token is not interchangeable with Googlebot | Product-control scope must be checked at execution; no Search inclusion claim. |
| PerplexityBot | Perplexity search discovery; [operator documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | Wildcard Allow, unchanged | Unknown; UA alone is insufficient | No authenticated service-specific observation. |

Primary references were revisited on 2026-12-01; operator policies are mutable. Google's
[AI Search guidance](https://developers.google.com/search/docs/appearance/ai-features)
continues to distinguish technical eligibility from guaranteed serving. No llms.txt,
training-policy update, IndexNow submission or analytics integration is required by
this implementation. Use source-backed visible content and current official instructions,
not special ranking or model-preference prompts. Check IP/operator authenticity without
bypassing rate limits, authentication or host protections.

## Accepted hostname policy and pending hosting adjustment

On 2026-12-01 the maintainer accepted the recommendation with “OK Vamos manter da
forma recomendada”: `https://finkore.dev/` is the primary origin, and `www.finkore.dev`
is retained only to redirect visitors to the equivalent non-www HTTPS URL. Use a
permanent server-side redirect (301, or the host's supported 308 equivalent), preserving
the path and query. This is the accepted direction, not a claim that the redirect
already exists. The observed HTTPS WWW response is still 200 with a non-www canonical.
Current robots and training-related permissions remain unchanged.

The maintainer [waived the quantitative pre-change baseline for this delivery](../decision-log.md#website-ai-baseline-waiver)
on 2026-12-06 and accepted only a private qualitative diagnosis. That baseline no
longer blocks this hosting adjustment. Confirm the existing hosting mechanism and
preserve rollback settings before execution; the waiver is not hosting or deployment
authorization. No configuration change or successful redirect is inferred from this
record. Do not ask again for the already accepted hostname direction.

The hosting owner can apply the following bounded change using the existing host/CDN
controls, without introducing an application server or a second site:

1. Retain WWW DNS resolution and a valid HTTPS certificate so both HTTP and HTTPS
   WWW requests can reach the redirect. Keep non-www DNS and serving intact.
2. Match only `www.finkore.dev`; redirect directly to `https://finkore.dev` with the
   original path and query. Do not copy an arbitrary request Host into Location, or
   redirect every path to Home. Prefer one hop rather than HTTP WWW → HTTPS WWW →
   non-www. Existing non-www HTTP continues to upgrade to non-www HTTPS.
3. Before changing the host, preserve the current rule/settings for rollback. Confirm
   the applicable configuration mechanism; no Apache, Nginx or CDN syntax is assumed
   from the static repository or a response's Server header.
4. Verify HTTP/HTTPS WWW Home and a deep reader with a query; require permanent status,
   the exact equivalent non-www HTTPS Location, valid certificates and no loop.
   The non-www target must still serve its expected content and canonical.
5. Test a missing WWW path: it redirects to the equivalent non-www path, which returns
   a real 404. Verify reader fragment navigation in the browser, and recheck robots
   and sitemap at the canonical origin. Record actual post-change observations;
   these are not verified crawler-IP or indexing results.

If the proposed rule fails those checks, restore the saved settings and investigate.
An accepted policy does not mark its pending deployment or the actual AI baseline
complete. Crawler permission changes retain their separate decision scope.

<a id="hostinger-shared-hosting-preparation"></a>
## Hostinger shared-hosting preparation — 2026-12-07

The maintainer identified the provider as Hostinger shared hosting. Hostinger's
[File Manager/.htaccess instructions](https://www.hostinger.com/support/1583307-how-to-create-an-htaccess-file-at-hostinger/)
confirm support for these per-directory rules. Open the selected finkore.dev site
in File Manager and find its actual document root, containing `index.html`;
Hostinger normally calls this folder `public_html`. An FTP login may expose the
same folder as a virtual `/`; do not change the existing deployment destination
from the File Manager label alone.

`learn/.htaccess` now owns the bounded WWW redirect and travels through the
existing GitHub Actions upload. On 2026-12-07 the maintainer stated that the hosting
contents come from that workflow and that a missing repository file is absent
there. This is the maintainer's reported state, not a remote file inspection.
The uploader overwrites matching tracked files and does not delete remote extras;
no automatic merge with hosting-generated configuration occurs.

The selected block below targets only the approved WWW hostname and redirects
to a fixed non-www HTTPS authority. It uses the original escaped request path;
the original query string passes through unchanged. Its presence in the checkout
does not mean it is installed or live-verified on the host:

```apache
# BEGIN FinKore canonical WWW redirect
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\.finkore\.dev(?::(?:80|443))?$ [NC]
RewriteCond %{THE_REQUEST} "\s(/[^\s?]*)"
RewriteRule ^ https://finkore.dev%1 [R=301,L,NE]
# END FinKore canonical WWW redirect

```

[Apache's rewrite variable reference](https://httpd.apache.org/docs/2.4/mod/mod_rewrite.html)
distinguishes the original, undecoded `THE_REQUEST` from the decoded path variables
and documents default query-string preservation. The
[NE flag](https://httpd.apache.org/docs/2.4/rewrite/flags.html#flag_ne) keeps the already
escaped path from being escaped a second time. No query-string append/discard flag
is used. Keep this rule in the repository-owned file; do not generate or edit a
second copy during the build. The existing workflow includes tracked dotfiles, so
this file must be committed with the exact source approved for delivery. If a
pre-existing server copy is discovered, preserve it in a private local backup and
review competing rules before that exact delivery; do not store public `.bak` files.
If the file is newly installed, rollback removes its managed block/file through
the hosting owner: re-uploading a previous Git tree alone will not delete it.

After an authorized integration, apply the HTTP/HTTPS WWW/deep-path/query/missing-
path checks above. Confirm that non-www remains served normally, encoded query
values and repeated parameters remain intact, and no redirect loop exists. If a
host-level Force HTTPS rule runs before `.htaccess`, an extra hop may remain;
inspect that setting before changing it, without disabling HTTPS or certificate
coverage. Keep the saved original file/settings available for rollback. File
preparation does not close M02 host execution or authorize website delivery.
Because this file is delivered with the website, M02 host verification follows the
actual authorized upload and remains a dependency of M14 live-delivery acceptance;
it is not a prerequisite for preparing the local final tree.

## Owner setup checklist: Search Console and Bing Webmaster Tools

On 2026-12-01 the maintainer explicitly reported **no verified properties yet**. This
is not an observation of zero impressions, zero traffic or a rejected sitemap. No
account, DNS record, verification file/token, property or submission was created here.
The owner must complete these concrete steps before owner-verified inspection is done:

1. Sign in personally to [Google Search Console](https://search.google.com/search-console/about)
   and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Use an existing suitable
   account; decide any new-account scope personally. Never send credentials to Codex.
2. Check for an existing property before creating another. For a Google domain property
   use the exact owner-authorized DNS TXT method; a URL-prefix property is an alternative
   supported scope. Bing may support property import/verification; check its current UI.
   No token/DNS/hosting write is implied by requesting local metadata work.
3. Verify ownership in the service. Keep credentials and receipts private; only an
   explicitly selected public verification file may enter the public tree. Record
   domain/property type, verification status/date and accountable owner without tokens.
4. Check the actual canonical sitemap at `https://finkore.dev/sitemap.xml` and submit
   that URL in the verified property. Record the service's actual submission/status;
   submission does not guarantee crawl or index inclusion.
5. Inspect current Home, About, a technical reader and an approved article. After later
   approved deployment, inspect the new applied reader too. Record requested URL,
   fetched/indexed state, chosen canonical, errors and observation time. Do not fabricate
   current application URLs. Inspect any AI reporting/inclusion controls only if actually
   offered for that product/account; a generic guide is not evidence of account access.
6. Review actual coverage/query/date filters. Share only public-safe factual outcomes
   if desired. Counts/rates retain their true source, unit and window; unavailable data
   stays unavailable. No tracking script is installed by this process.

This owner action remains incomplete until actual verification and inspection evidence
is available. Static HTML and ordinary User-Agent probes cannot satisfy it. Later
public delivery still requires its separate authorization and final-tree publication
checks; neither verified webmaster ownership nor a successful local build grants it.
