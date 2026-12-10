# Evidence register and repository assessment

**Assessment date:** 2026-11-24 (Europe/Berlin).

**Institutional acceptance:** 2026-11-25; [approval and scope](decision-log.md#approval-record).
Acceptance changes institutional approval states only; source assessments,
reading extents, maturity classifications and validation limits are preserved.

**Baseline:** `b36794da5893e4170186adc416003e104f684170`; working tree initially clean.

**Scope:** Local repository evidence and available Git history, not a live-site,
external-source, professional-credential or adoption audit.

This register is a dated basis for institutional claims. It does not duplicate
or replace collection-local financial curation or the generated Experts index.
All links are relative to this document; displayed paths identify repository
locations. Claim IDs are communication identifiers, not normative requirements.

## Investigation scope and actual structure

Read the root [AGENTS.md](../../AGENTS.md),
[CONTRIBUTING.md](../../CONTRIBUTING.md), and the local instructions under
[Code Evidence](../../experts/code-evidence/AGENTS.md) and
[Research](../../experts/research/AGENTS.md). These were the AGENTS.md files
discovered in the checkout. No separate institutional documentation area,
founder evidence dossier or active working plan was found at the baseline.
Existing `docs/decisions/` concerns licensing; `docs/governance/` concerns
contributor rights and license history, rather than a complete institutional
identity. A dedicated `docs/institutional/` therefore has a demonstrated purpose.

| Actual location | Responsibility and inspected evidence | Institutional significance |
| --- | --- | --- |
| Root | README, BRANDING, FOR_DESIGNERS, CONTRIBUTING, SECURITY, license/notice/trademark documents, package scripts and AGENTS. | Current communication, authority, contribution rules and boundaries. |
| `docs/coreDoc/` | Complete CoreDoc principles, financial rules, scope and authority. | Foundation-level financial obligations; no institutional rewriting. |
| `spec/` | Index, conventions, glossary, five domain indexes and their documented scope. | Stable precise financial contract; institutional vocabulary defers to it. |
| `conformance/` | README, manifest, traceability, consumer guidance and representative Money cases already explained in the README. | Published acceptance artifacts, not current execution of a maintained implementation. |
| `agentic/` | README, registry structure and canonical IDs, safety and policy boundaries. | Machine-client semantics, with execution and authorization outside the repository. |
| `experts/` | Collection overview, unified traceability and collection-local records. | Four established non-normative evidence collections and shared navigation. |
| `experts/code-evidence/` | README, local instructions, repositories catalog, rule record `CE-RULE-0001` / `CE-FINDING-0001`, traceability model. | Commit-pinned observations, alternative policies and bounded external result summaries. |
| `experts/research/` | README, local instructions, catalog/index structure and `allFindings.md` scope, origins and limitations. | Discovery, source reading and critical review are separate; findings remain pending validation. |
| `experts/legacy/` | README, both published interview records, approval statements and confidentiality note. | Preserved professional history has value independently of normative adoption. |
| `experts/reviews/` | README and ER-0001 framing, attribution, comparison boundaries and interview structure. | A specialist account and its analysis do not establish institution-wide approval. |
| `experts/tools/` and collection tools | Existing responsibilities documented in collection guidance. | Evidence maintenance stays separate from normative verification. |
| `docs/tools/` | README, documentation/architecture checker scope, package scripts and verification workflow. | Existing artifact validation and source-to-reader mappings. |
| `docs/governance/`, `docs/decisions/` | Contributor licensing, license history and licensing ADR. | Existing open decisions; no CLA or separate legal institution inferred. |
| `docs/releases/` and Git | Release history plus dated commits and selected historical content. | Institutional turning points with current versus historical capability distinguished. |
| `learn/` | Home, generated About page, Network, research/review/Legacy readers, source mappings and deployment documentation. | Current public source; no live production availability or rendered-layout assessment performed here. |
| `.github/` | CODEOWNERS, verification/deployment workflows and documented deployment scope. | Maintainer authority and artifact-only CI; hosting publishes Learn separately. Remote settings were not audited. |

This is a comprehensive investigation of responsibilities and communication
surfaces, with representative evidence reading. It is not a fresh full reading
of every publication, every upstream code function, all vectors or each generated
HTML page. Source-level financial validation was neither needed nor authorized
for this editorial milestone. No discovery, curation, fingerprints or generated
evidence indexes were changed.

## Historical evolution

The dates and abbreviated commits below are locators in available local Git
history. The milestones are institutional interpretations of those changes,
not new release entries. Full history and
[release notes](../releases/README.md) remain authoritative historical records.

| Date / commit | Repository evidence | Institutional interpretation and limit |
| --- | --- | --- |
| 2026-08-31 / `1248103`, `f23fda3` | Initial README names FinFlow as a TypeScript toolkit; same-day specification README makes language-independent behavior authoritative. | The origin included a toolkit idea and quickly became specification-first. Do not retroactively call it a research institution. |
| 2026-09-01–04 / `f007bd6`, `64790aa`, `a47f9fc`, `c4012e4` | Conformance, Agentic documentation, TypeScript implementation and rename to FinKore. | Early technical expansion included executable repository surfaces that are now historical. |
| 2026-09-05–14 / `ed85cce`, `135778a`, `5b0a7b9`, `c132e40` | Audit, Approvals, Entities and CoreDoc work alongside Money/Workflow development. | Financial scope and foundation-level articulation expanded; today's exact scope comes from current documents. |
| 2026-10-02–03 / `64a5ad4`, `4204a28`, `6534c76` | Removal of maintained implementations/runner, scope documentation alignment and Core 1.0 baseline. | Deliberate separation of published contract from consumer-owned execution; older execution claims remain historical. |
| 2026-10-04 / `265a62a`, `6fd1a37` | Stable Core 2.0 and subsequent corrective baseline. | Stable compatibility governance did not establish industry adoption or external certification. |
| 2026-10-07–30 / `2ea5743`, `a296187`, `38dedfa` | Brand guidance, homepage founder content and Network page. | Institutional presentation, visible founder role and participation intentions became explicit. |
| 2026-11-09 / `fd9b4a5` | Expert Review program introduced. | Specialist participation was invited; invitation and completed review remain separate states. |
| 2026-11-12 / `3700bc4` | Legacy Archive and first approved interview. | Professional preservation became an actual publication activity. |
| 2026-11-16–17 / `eb53753`, `df40400`, `b43e39f` | Research catalogs/review, second Legacy interview and Experts introduction. | Academic investigation and preserved practitioner knowledge joined the technical foundation. |
| 2026-11-19 / `beabbf9`, `191c031`, `f2522e6`, `bc81d03` | Code Evidence introduced; collections grouped under Experts; shared traceability; Vandeir Silva report. | Evidence-based comparison and attributable specialist accounts became substantial repository outputs, with approval limits retained. |
| 2026-11-22–24 / `cc9bd13`, `55dd866`, `ca3c1cb`, `b36794d` | Expanded code evidence, Core 2.0.5 artifacts/release indexes and current evidence presentation. | Current scope combines mature contract artifacts with evolving investigation and publication. This does not make all findings independently validated. |

Current identity should reflect that accumulated work while preserving the
contract/execution separation. Broader investigation is supported; claims of a
university, certification authority, staffed research institute or operational
funding program are not.

## Communication assessment

| Issue ID | Source and present wording or structure | Assessment | Milestone 01 resolution / later action |
| --- | --- | --- | --- |
| INST-A001 | `README.md`, `learn/index.html`, generated `learn/about.html`: specification-first opening. | Accurate for Core but incomplete for the full initiative; research and preservation are secondary reading links. | Accepted umbrella definition leads with knowledge and purpose; public migration reserved for Milestones 04/07. |
| INST-A002 | `BRANDING.md` §§1, 3, 12–14: specification/reference, engineering-first audience and two brand pillars. | Rigor and scope safeguards remain useful; institutional breadth and non-implementer value are underrepresented. Brand “The Standard” can be overread as industry recognition. | Define initiative versus Core, broader audiences and qualified standard usage. Preserve visual pillars and artwork. |
| INST-A003 | `experts/README.md` has four collections; `learn/network.html` introduces Experts with Research, Legacy and Reviews. | Actual Code Evidence work is missing from that public grouping. Network also appears to contain the evidence dimension. | Document all four collections and propose separate content/participation responsibilities under INST-D002. |
| INST-A004 | `FOR_DESIGNERS.md` Network table says Legacy is current priority with a published interview, and lists Experts as an initiative. | Reflects an earlier emphasis and grouping; current repository contains two interviews and four Experts collections. | Record dated inventory and source hierarchy; later design work must recheck stages rather than copy the older table. |
| INST-A005 | `docs/where-to-start.md` and contributor repository map prioritize implementation and technical artifact changes. | Useful implementation guidance; no equally prominent consolidated route for a non-technical knowledge reader. | Audience matrix provides independent reading routes without changing public navigation. |
| INST-A006 | `learn/network.html`: Club activities being shaped, Contests no open contest, Angel no funding/applications. | Honest qualifiers already exist; aspirational program prose can become misleading when excerpted alone. | Require stage qualifiers alongside every reused program description. Do not create programs. |
| INST-A007 | `learn/index.html` founder section and `CONTRIBUTING.md` / CODEOWNERS. | Founder is already visible and project authority is explicit. Career duration and sector history are self-description without separate corroboration here. | Use sourced role and attributable work; reserve professional substantiation/biography for Milestone 06. |
| INST-A008 | `experts/research/allFindings.md`, Code Evidence README and Reviews scope notes. | Strong local limits can disappear in umbrella copy: partial reading, pending validation, selected execution and specialist consultation differ. | Claims policy and register carry those distinctions into reusable messaging. |
| INST-A009 | `README.md#partners` and homepage supporter acknowledgement. | Supports an acknowledgement of Savoia Barker; does not establish financial, commercial, academic or certification terms. | Retain limited acknowledgement; prohibit extrapolated partnership claims. |
| INST-A010 | `docs/releases/README.md` and historical implementation commits. | History clearly labels removed executable surfaces; historical counts/results can still be copied as current capability. | Preserve chronology and explicit current scope. No current reference implementation or runner claim. |
| INST-A011 | No existing consolidated institutional mission, vision, audience strategy or claim/decision register found. | Repeated future communication would need to reconstruct authority and maturity from scattered sources. | Establish this package with clear ownership, stable IDs and pending strategic approval. |

These are documented communication assessments, not external-user findings.
Existing public text is intentionally unchanged. No unsupported claim identified
here is incorporated as a factual achievement in the accepted identity.

## Claim register

Classification is one of Established, In progress, Planned, Aspirational or
Unsupported. **Recorded** in the approval column means a bounded source fact
was recorded in this assessment; it does not claim new founder approval,
independent financial validation or publication authorization. The specific
source's approval state always controls. Institutional acceptance is recorded
separately and does not change source validation states.

| Claim ID | Bounded claim | Supporting artifact / evidence location | Maturity | Limitations | Approval status |
| --- | --- | --- | --- | --- | --- |
| INST-C001 | Maintainer-directed public work supports proposing an independent, open research and engineering initiative. | [CONTRIBUTING.md](../../CONTRIBUTING.md#open-contributions-and-maintainer-authority), [experts/README.md](../../experts/README.md), [spec/README.md](../../spec/README.md). | Established basis; institutional synthesis accepted. | Independent does not mean financially independent or independently validated; no legal-entity claim. | Accepted by the founder on 2026-11-25: INST-D001. |
| INST-C002 | Four non-normative evidence collections exist. | [experts/README.md](../../experts/README.md), collection table. | Established. | Collection existence is not full validation or a staffed specialist organization. | Recorded; collection approvals remain local. |
| INST-C003 | Public implementation investigation is commit-pinned and bounded. | [Code Evidence README](../../experts/code-evidence/README.md), [repositories.json](../../experts/code-evidence/repositories.json), rule source identities. | Established. | Static observations, native probes and faithful case comparisons differ; recurrence does not accept rules. | Recorded; independent validation remains separate. |
| INST-C004 | Observations include alternative policies and counterpoints. | [CE-RULE-0001](../../experts/code-evidence/rules/CE-RULE-0001.json), `CE-FINDING-0001`. | Established. | A counterpoint is not proof that FinKore or the upstream library is wrong in every context. | Recorded; no new financial acceptance. |
| INST-C005 | Bounded external evaluations are retained as attributed summaries. | [Code Evidence README](../../experts/code-evidence/README.md#bounded-execution-results), [2.0.5 release entry](../releases/README.md#finkore-core-205-2026-11-24). | Established. | Selected cases, unsupported outcomes and controls remain scoped; no maintained runner or whole-library certificate. Results were not rerun here. | Recorded; original result/publication states preserved. |
| INST-C006 | Academic discovery, source-reading records and critical review are present. | [Research README](../../experts/research/README.md), [allFindings.md](../../experts/research/allFindings.md#scope-and-coverage), catalog/index files. | Established. | Discovery entries are not all fully read or independent studies; this assessment did not reopen papers. | Recorded; source findings retain `pending_validation`. |
| INST-C007 | Research interpretation and validation remain incomplete in scope. | [allFindings.md](../../experts/research/allFindings.md#scope-and-coverage): partial overall review and evidence limits. | In progress. | Completion of an attempted review differs from full reading and financial acceptance. | Pending validation as recorded by the collection. |
| INST-C008 | Two approved professional interviews preserve legacy engineering experience. | [Legacy README](../../experts/legacy/README.md#interviews), interview [001](../../experts/legacy/interviews/001-elaine-richardson.md) and [002](../../experts/legacy/interviews/002-otilia-borges.md), status fields. | Established. | Approval is for publication of an account, not independent corroboration of its every assertion. Confidential omissions remain omitted. | Existing statuses: interviewee approval for 001; maintainer-confirmed publication approval for 002. |
| INST-C009 | A specialist report relates an operational account to CoreDoc with stated limits. | [ER-0001](../../experts/reviews/reports/001-vandeir-silva.md), introduction, profile and comparisons; [Reviews README](../../experts/reviews/README.md). | Established. | Supplied biography, translation and analyst interpretation retain their limitations. No global specialist sign-off. | Recorded; do not expand participant validation or publication scope. |
| INST-C010 | Generated shared evidence navigation coexists with collection-local curation. | [Experts README](../../experts/README.md), [traceability](../../experts/traceability.md). | Established. | Generated currentness does not accept requirements, refresh reviews or authorize publication. | Recorded; no index edits or renewed approval. |
| INST-C011 | Core 2.0.5 is a stable financial contract in five domains. | [spec/README.md](../../spec/README.md#status), [CoreDoc](../coreDoc/core-doc.md#scope). | Established. | Stability is bounded by domain scope and compatibility policy, not universal correctness. | Existing published baseline; institutional change not implied. |
| INST-C012 | Foundation-level obligations precede precise specifications and derived artifacts. | [CoreDoc relationships](../coreDoc/core-doc.md#relationship-with-specifications), [spec conventions](../../spec/conventions.md). | Established. | Evidence and fixture expectations do not override normative behavior. | Existing technical governance. |
| INST-C013 | Portable acceptance cases, manifest discovery and requirement traceability are available. | [conformance/README.md](../../conformance/README.md), [manifest.json](../../conformance/manifest.json), [traceability.md](../../conformance/traceability.md). | Established. | A published case is not an executed pass, exhaustive coverage or implementation conformance. Counts are baseline-specific. | Recorded; no fixture changes. |
| INST-C014 | Agentic documentation describes canonical operations for machine clients. | [agentic/README.md](../../agentic/README.md), [registry](../../agentic/operations.md), [safety](../../agentic/safety.md). | Established. | No transport, hosted agent, autonomous policy or authorization bypass. | Existing contract; no new operations or aliases. |
| INST-C015 | Repository checks validate artifacts while consumers own implementation and execution. | [docs/tools/README.md](../tools/README.md#verification-and-dependency-review), [verify.yml](../../.github/workflows/verify.yml), [implementation guide](../implementation-guide.md). | Established. | A local pass does not test a financial implementation or establish live deployment health. | Existing workflow; local results recorded separately. |
| INST-C016 | Will Gittens is identified as Founder and Lead Maintainer. | [learn/index.html](../../learn/index.html), founder section. | Established project-role statement. | No credential, legal office, career duration or institutional affiliation inferred. | Existing public attribution; positioning accepted on 2026-11-25 under INST-D004. |
| INST-C017 | `@willgittens` retains final integration authority. | [CONTRIBUTING.md](../../CONTRIBUTING.md#open-contributions-and-maintainer-authority), [CODEOWNERS](../../.github/CODEOWNERS). | Established. | Does not prove remote access settings or create a new governing body. | Existing repository policy. |
| INST-C018 | Contribution and discussion routes are available; non-code participation is invited. | [CONTRIBUTING.md](../../CONTRIBUTING.md), [Network source](../../learn/network.html), [Legacy invitation](../../experts/legacy/README.md#share-your-story). | Established. | Links and invitations do not establish actual attendance, memberships, new submissions or program operations. | Existing routes; no external messages sent. |
| INST-C019 | Club discussions/interest exist while organized activities are being shaped. | [learn/network.html](../../learn/network.html), Club stage and closing qualification. | In progress for activities; route available. | No established regular talks, workshops or event calendar evidenced. | Existing invitation; no new program approved. |
| INST-C020 | Contests is in preparation; no contest is open. | [learn/network.html](../../learn/network.html), Contests section. | Planned. | No published opening dates, prize commitments or complete contest terms established. | Existing intention, not launch authorization. |
| INST-C021 | Angel is a proposed grant initiative under development. | [learn/network.html](../../learn/network.html), Angel sections. | In progress proposal. | Funding and applications unavailable; depends on partners, resources and program terms. | Proposal only; no funding or partnership commitment. |
| INST-C022 | Savoia Barker is publicly acknowledged for support. | [README.md#partners](../../README.md#partners), homepage support section. | Established acknowledgement. | No contribution amount, agreement, funding status, endorsement or shared governance inferred. | Existing public acknowledgement only. |
| INST-C023 | Maintained implementations and runner were removed from repository scope. | Git `64a5ad4`; [release-history framing](../releases/README.md); [current scope](../../spec/README.md#non-goals). | Established historical transition; discontinued surfaces. | Historical implementation results are not current maintained capability. | Existing scope decision. |
| INST-C024 | Project-owned materials use the existing MPL-2.0 baseline unless otherwise stated. | [LICENSING.md](../../LICENSING.md), [LICENSE](../../LICENSE), [third-party notices](../../THIRD_PARTY_LICENSES.md). | Established repository declaration. | Refer to source terms and exceptions; no new license, warranty or legal interpretation. | Existing licensing; unchanged. |
| INST-C025 | Broad intended audiences are supported by existing rationale, collections and participation invitations. | [CoreDoc purpose](../coreDoc/core-doc.md#purpose), [Legacy](../../experts/legacy/README.md), [Network](../../learn/network.html), [brand audience](../../BRANDING.md#12-audience). | Established basis; audience prioritization accepted. | Not measured audience composition or proof that every listed profession uses FinKore. | Strategy accepted on 2026-11-25 under INST-D001. |
| INST-C026 | FinKore aims to preserve knowledge and reduce repeated rediscovery across generations and technologies. | [brand purpose](../../BRANDING.md#2-the-core-problem), [Legacy purposes](../../experts/legacy/README.md#why-this-archive-exists), accepted [vision](mission-vision-values.md#vision). | Aspirational. | No quantified savings, defect reduction, adoption or successful transfer established. | Vision accepted on 2026-11-25 under INST-D001; remains aspirational. |
| INST-C027 | Recognition as an industry standard is an ambition in current communication. | [LICENSING.md](../../LICENSING.md#why-finkore-uses-mpl-20), stated licensing goals. | Aspirational. | Not evidence of current standards-body recognition or industry-wide adoption. | Existing stated goal; no achieved-status claim accepted here. |
| INST-C028 | Existing homepage describes over 25 years of founder engineering experience and financial-system work. | [learn/index.html](../../learn/index.html), founder paragraphs. | Established as self-description; independent substantiation absent. | The repository does not corroborate the full professional record. Do not promote it to verified biography evidence. | Defer new detailed biography use to Milestone 06. |
| INST-C029 | FinKore is independently validated, certified, accredited, universally correct or regulator-approved. | No substantiating artifact found; current [scope limits](../../LICENSING.md) and [review limits](../../experts/README.md) prohibit that inference. | Unsupported. | Source records, internal checks and consultation are insufficient for these broader assertions. | Excluded from accepted factual identity. |
| INST-C030 | FinKore has established production adoption, industry-wide use or formal academic partnerships/endorsement. | No adoption dossier, endorsement or agreement found in examined sources. | Unsupported. | Absence in this repository is not proof no external relationship exists; none can be claimed here. | Excluded pending separately supplied evidence. |
| INST-C031 | Club events, open prize contests or available Angel funding are operational. | Contradicted by explicit stages in [learn/network.html](../../learn/network.html). | Unsupported. | Reading a proposal or expressing interest is not accessing an operational program. | Excluded; preserve INST-C019–INST-C021 qualifiers. |
| INST-C032 | FinKore maintains a reference implementation, installable financial packages or executable agent service. | Contradicted by [current README boundaries](../../README.md#what-do-you-actually-get) and [Agentic architecture](../../agentic/README.md#architectural-position). | Unsupported as a current capability. | Historical code and external evaluation summaries do not restore removed surfaces. | Excluded from current identity. |
| INST-C033 | The founder holds academic qualifications, financial certifications or institutional affiliations. | No supporting professional dossier found. | Unsupported by this assessment. | Do not infer credentials from leadership or copy a participant's credentials onto the founder. | Excluded; any later claim needs evidence and scoped approval. |

## Reuse and freshness

The important identity claims are INST-C001–INST-C018 and INST-C025–INST-C026.
Program language must also carry INST-C019–INST-C021. Founder copy follows
INST-C016–INST-C017 and the limits of INST-C028/INST-C033. Unsupported rows are
rejection boundaries, never building blocks for official descriptions.

When facts change, inspect the underlying source, update this assessment's
affected rows and dependent copy, and record the actual reviewed baseline. Do
not mark all sources revalidated because the repository passes verification.
New financial evidence still follows collection-local curation and the
specification-first workflow; this register is not another financial index.

## M09 bounded reassessment

**Date:** 2026-11-26, Europe/Berlin. **Starting revision:**
`43ef95626e5c6124d37a2bb3998487b7ef9af9ec`, plus the M09 candidate changes.
The original 2026-11-24 assessment above remains historical. This is the current
institutional communication check, not renewed financial/source validation.
The existing INST-C identities remain authoritative; no parallel claims registry
is introduced. Founder details still belong in the founder evidence register.

| Existing claims / reviewed current statement | Current supporting artifact and baseline | Classification, qualification and correction |
| --- | --- | --- |
| INST-C001/002/025: independent research/engineering initiative; three responsibilities and multiple audiences | Accepted M01 positioning; current root README, home/initiative/Network and four Experts entry points. | **Supported within explicit scope.** Maintainer-directed independence, not a staffed institute, legal/financial independence or measured audience composition. No identity change. |
| INST-C003–007: pinned implementation observations and academic research with limitations | Saved public projection, exact M08 source receipts, original Code/Research records; checked current public selections. | **Supported within explicit scope.** Discovery, selected reading, static observations, historical execution and independent validation remain separate. Source review dates/conclusions unchanged. |
| INST-C008/009: existing practitioner/specialist participation | Two approved original Legacy accounts and ER-0001, actual source/reader registrations. | **Supported within explicit scope.** Prior scoped participation exists; no new M09 review response recorded. Permission for new derivatives, profiles or excerpts cannot be inferred. |
| INST-C010/013/015: generated navigation, portable cases and verification | Current source-to-reader tools, manifest/traceability, M05 manifest and checks in the M09 report. | **Supported within explicit scope.** Artifact validation is not financial execution, exhaustive conformance or live hosting health. Optional M02 baseline guard still detects intentional later communication changes. |
| INST-C011/012/014/023/032: Core 2.0.5 contract and consumer-owned execution | Current spec/conformance/Agentic indexes, consumer guide and available history; no change under normative roots during M01–M09. | **Supported** for current bounded capabilities; maintained implementations, runner, installable financial packages and agent service remain **unsupported**. A consumer-owned binding is not a repository adapter API. |
| INST-C016/017/028/033: founder role, contribution and professional background | Accepted M06 BIO/portfolio/register, current founder/case readers, CONTRIBUTING/CODEOWNERS. | Role and attributable work **supported within explicit scope**. INST-C028's old homepage experience wording is historical; current selected copy omits uncorroborated duration. Degrees/certifications/affiliations remain **unsupported**. New M09 personal announcement **requires approval**. |
| INST-C018–021/031: participation and planned Network programs | Current Network and existing contribution/Discussion routes, public-safe scoped participation added in M09. | Existing routes **supported**; operational events, contests, grants and staffing **unsupported**. No appointment, response guarantee or campaign created. |
| INST-C022/024/027: support acknowledgement, licensing and standards ambition | Existing homepage/support statement and governing license/notice documents, unchanged legal terms. | **Supported within explicit scope** for acknowledgement/licensing declaration; partnership, quantified funding or achieved industry-standard recognition **unsupported**. No new legal claim. |
| INST-C029/030: certification, independent financial approval, production adoption or academic partnership | No qualifying whole-project validation/adoption dossier in the examined repository; M05 independent validation remains unavailable. | **Unsupported** as achieved claims. Empty M09 receipts are not proof of zero outside activity. Formal audit, regulatory compliance, accreditation, universal correctness or endorsement must not be implied. |
| M05-derived public counts and new publication discoverability | Current `learn/data/metrics.json`, versioned registry/units; editorial registry with eight existing readers, six approved articles and two held drafts. | **Supported within explicit scope.** Publication records/routes are not readers, citations, completed source readings or actual new publication events. No new public metric definition/trend. M08 article dates stay null. |
| Public relaunch/readiness statement | Local current candidate, existing workflow and M09 readiness/report. Cached repository page retrieved 2026-11-26; direct site retrieval unavailable. | Local preparation **supported**. Deployment/availability/announcement **not established**. Cached metadata still reflects older Core-focused text/topics; do not label this a live Settings export. Exact M04 metadata is already accepted; execution/access verification remains outstanding. |

Corrections in the owning M05/M06/M08 entry points remove future/pre-implementation
wording that no longer describes the local site. The original dated reports,
source permission holds and method adoption scope remain intact. Public relaunch
copy links substantive work and identifies its evidence limits. No unsupported
high-risk assurance or adoption statement was promoted to fill a launch narrative.

<a id="architectural-positioning-proposal"></a>

## Architectural positioning proposal — 2026-12-09

This bounded addendum examines the
[architectural model](architectural-positioning.md). It does not renew the
original assessment or any financial source review. The
[implementation-plan approval](decision-log.md#finkore-221-plan-approval)
authorizes preparation; the concrete M01 model subsequently received
[founder acceptance](decision-log.md#fk221-m01-acceptance). Later chapter additions
remain separately reviewed. These are communication claim IDs,
not financial requirements or new evidence-collection records.

| Claim ID | Proposed claim / inspected basis | Assessment and limitation | Approval state |
| --- | --- | --- | --- |
| INST-C034 | The Financial Domain Contract Layer describes the existing technology-independent financial contract as an engineering reference. Basis: [CoreDoc](../coreDoc/core-doc.md), [implementation authority](../implementation-guide.md#authority-and-boundaries) and [consumer guide](../../conformance/consumer-guide.md). | Proposed explanatory category grounded in current artifact ownership. No runtime, mandatory architecture or industry-standard recognition follows. | M01 definition accepted on 2026-12-09; no new financial behavior. |
| INST-C035 | The Financial Domain Knowledge Layer includes contract artifacts and contextual evidence, alternatives, method and limitations. Basis: [institutional lifecycle](institutional-architecture.md#knowledge-lifecycle), [Experts](../../experts/README.md) and [methodology](research-methodology/README.md). | Proposed perspective on available material, not proof of a complete evidence chain, universal financial truth, retrieval system or independently validated corpus. | M01 definition accepted on 2026-12-09. |
| INST-C036 | A team can consult FinKore without installing a financial package or adding a required FinKore runtime. Basis: [starting guide](../where-to-start.md), [responsibilities](website/responsibilities.md) and [Agentic architecture](../../agentic/README.md#architectural-position). | Supported scope statement. A consumer's optional document retrieval, execution tooling and runtime dependencies remain its own choices. No adoption or integration observation is claimed. | Existing scope retained; M01 explanation accepted on 2026-12-09. |
| INST-C037 | Financial behavior verification requires scoped implementation observations and comparison, distinct from artifact checks. Basis: [consumer claims](../../conformance/consumer-guide.md#making-a-conformance-claim), [traceability](../../conformance/traceability.md) and [tool guidance](../tools/README.md). | Supported distinction. Published expectations, repository checks and selected-case matches do not establish exhaustive conformance, certification, regulatory compliance or independent validation. No financial operation was executed for M01. | Existing obligations retained; M01 definition accepted on 2026-12-09. |
| INST-C038 | Existing static sources can inform human and agent engineering; a future official consumer Skill is a separate proposal. Basis: [Agentic readiness](../../agentic/README.md#agentic-readiness), [prompt maintenance](website/prompt-maintenance.md), [Explorer ownership](website/knowledge.md) and inspected contributor skills. | Available documents and static discovery are distinct from an executable Skill, RAG, MCP or observed model reliability. No consumer-facing Skill was created or announced as available. | M01 model accepted on 2026-12-09; future implementation remains outside 2.2.1. |
| INST-C039 | “The knowledge layer behind reliable financial software.” could serve as supporting technical communication. Basis: [messaging evaluation](architectural-positioning.md#relationship-to-institutional-messaging). | Proposed copy with an assurance risk; no measured reliability improvement or source-backed outcome is established. Recommend direct explanatory prose and retain accepted INST-D003. | FK221-D03 recommendation accepted within M01; phrase remains unadopted. |

External references in the chapter support only comparisons with adjacent
technical concepts. They do not establish FinKore's category names, endorse the
project or supply financial validation. The two paper references were consulted
at abstract/metadata level; no research collection, source assessment, participant
permission or public selection was changed.


### Expanded architectural guidance — M02–M04

Prepared on 2026-12-09 after M01 acceptance. The expanded chapter adds source
ownership, current five-domain scope, consumer responsibilities, five adoption
modes, fourteen FAQ answers, four explanatory text diagrams and four illustrative
stack arrangements. These are engineering explanations derived from existing
contract/consumer guidance, not new normative requirements, financial execution,
compatibility findings, technology recommendations or records of actual adoption.
The eight accepted M01 definition profiles are unchanged.

The exact expanded chapter and technical-reader model received
[FK221-D02 acceptance](decision-log.md#fk221-d02-acceptance) on 2026-12-09.
The registered `architecture.html` reader reuses existing public Learn assets
and approved reading metadata for PUB-0017, PUB-0018, PUB-0015 and PUB-0016.
Local public eligibility is authorized; no publication date, new participant reuse
or remote authorization follows. Existing manuscripts and their original human
approvals remain unchanged; release-source metadata maintenance is separately
recorded in the decision log.
