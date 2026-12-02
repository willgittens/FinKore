# Editorial architecture and publications

**M08 status:** Accepted by the founder on 2026-11-26 (Europe/Berlin).
See [acceptance and manuscript receipts](../decision-log.md#m08-acceptance).
Six manuscripts are approved local artifacts; two derivative manuscripts remain
on permission hold. No deployment or external distribution is authorized or performed.

FinKore publishes to help people understand the decisions inside financial
software, preserve engineering knowledge and question assumptions with inspectable
evidence. A publication should offer value before asking a reader to adopt a
contract or follow its founder.

## Responsibilities and reading paths

| Canonical owner | Responsibility |
| --- | --- |
| [Editorial policy](policy.md) | Mission/voice, type requirements, lifecycle, proportional review, human authority, corrections, citation, metrics and sustainable planning. Existing institutional/research governance remains authoritative. |
| [Publication registry](publications.json) and [schema](publication.schema.json) | Stable PUB identity, source references, authors/credits, topics, permissions, approval receipts, revision events and visibility. This is the editable publication catalog; it does not replace source catalogs. |
| [Manuscripts](articles/) | Ten editorial manuscripts (eight approved, two held) and one separate approved static checklist resource. The two approved Applied knowledge guides have separate website source paths. Canonical financial/source records remain unchanged. |
| [Briefs and claim map](briefs.md) | Question, audience, reader value, intended structure, source scope and specific review limits for each draft. |
| [Templates](templates.md) | Ten practical type-specific writing patterns, including guidance for founder voice and permission-sensitive contributions. |
| [Backlog](backlog.json) | Editable 10-week relative planning proposal grounded in the 12 M02 editorial opportunities. [Markdown view](backlog.md) is generated; no dates are commitments. |
| [Editorial inbox](inbox.json) | Derived attention queue from M02 opportunities and the saved public evidence projection. New/changed fingerprints prompt triage; they do not produce articles or approval. |
| [Distribution packages](distribution/packages.md) | Eight LinkedIn drafts, channel fit and holds; two [technical adaptations](distribution/dev-rounding.md) / [architecture adaptation](distribution/dev-architecture.md), and [three discussion drafts](distribution/discussions.md). All remain internal drafts. |
| [Maintenance](maintenance.md) | Source checks, public generation, isolated review, approval binding, feeds, corrections and separately authorized delivery. |
| [M08 report](milestone-08-report.md) | Requested delivery assessment, validation, internal simulations, limitations and M09 handoff. |

The existing `learn/data/publications.json` remains the derived **public** index.
Version 1.1.0 adds publication-level identity and editorial metadata while retaining
the original four entry IDs and fields. PUB identifiers distinguish publications
from CE/MAP/REV/LGC source identities. Existing reading routes are preserved.
There is no database, external CMS, account, newsletter or automated posting service.

## Baseline and publication ecosystem

Baseline: clean branch `feature/finkore-reposition`, commit
`9ac49a4bcc535426b6371e12224330e1f14480e4`, investigated 2026-11-25.
The maintained contract is Core 2.0.5; conformance format and maintenance-package
versions are separate. The accepted M07 site has 80 HTML routes, local search,
three selected finding presentations, two approved interviews, an existing
specialist report, six accepted founder cases and a release-only RSS foundation.

The registry imports eight **existing presentation records**: the three findings,
two interviews, one report, a case-study collection and the recorded Core release.
The complete Research reader also contains 23 selected considerations, and Code
Evidence exposes selected comparisons through its existing source projection.
Those source-level records remain in their canonical indexes. They are not counted
as newly authored M08 articles or copied into another research catalog.

The opportunity assessment reuses M02's twelve briefs rather than rebuilding its
knowledge inventory. The largest gaps were a complete manuscript workflow,
publication/source identity separation, reusable long-form generation, review-only
previews, structured corrections and distribution-ready adaptations. Existing
readers already supplied sound attribution, stable URLs and source-specific limits.

The public Discussions index was readable, including Ideas, General and Q&A
categories; some dynamic elements failed to load. That observation does not verify
remote permissions, moderation, readership or every discussion. No authenticated
account/channel inspection or remote modification occurred.

## Initial portfolio

| Publication | Manuscript | Main contribution | Current approval boundary |
| --- | --- | --- | --- |
| PUB-0009 | [The last cent is a policy decision](articles/PUB-0009.md) | Residual recipient policy differs from total conservation in a pinned comparison. | Approved on 2026-11-26; not published. |
| PUB-0010 | [Internal precision is not a display setting](articles/PUB-0010.md) | Separates the paper's architecture from its narrow internal-accuracy observation and Core interpretation. | Approved on 2026-11-26; selected reading and unvalidated equations remain explicit. |
| PUB-0011 | [Modernization preserves meaning, not just syntax](articles/PUB-0011.md) | Uses Otilia's account to distinguish informed preservation from mechanical translation. | Awaiting derivative participant permission and founder approval. |
| PUB-0012 | [A rounding mode does not choose when to round](articles/PUB-0012.md) | A concrete example separates rounding sequence, exact arithmetic and negative-mode semantics. | Approved on 2026-11-26; not published. |
| PUB-0013 | [Which facts are fit for a decision?](articles/PUB-0013.md) | Coherence, age and batch context offer complementary questions, not mutual validation. | Awaiting derivative participant permission and founder approval. |
| PUB-0014 | [A useful research result can be “not supported”](articles/PUB-0014.md) | Explains the failed inference in an existing review without discrediting the underlying paper. | Approved on 2026-11-26; source/DOI uncertainty remains unresolved. |
| PUB-0015 | [Why the contract leaves execution to its consumers](articles/PUB-0015.md) | An attributable architecture trade-off with no claimed adoption or productivity result. | Approved on 2026-11-26; no invented personal voice. |
| PUB-0016 | [What would make a conformance claim inspectable?](articles/PUB-0016.md) | An open research invitation about scoped evidence, applicability and execution. | Approved on 2026-11-26; no new certification/reporting protocol. |

All eight are substantive manuscripts. Six have bound human approval receipts
and are included in the local publication-ready tree; two remain review drafts.
No new manuscript has an actual publication date or external publication event. The existing
interviews remain integrated but are not claimed as new production. Specialist-led
KI-EDIT-0005 and investigation-dependent KI-EDIT-0010/0011 remain held; their gaps
were not filled with invented content. New first-person founder essays were not
manufactured. The optional series labels and conditional cadence are accepted; no schedule or
public series announcement is implied.

## Public and review paths

One filtered public list drives publication rows, topic pages, related links,
search, sitemap and RSS. Draft/restricted records do not enter those outputs.
Only actual dated public records enter the feed; unknown original dates remain
null. The existing release GUID is retained. Shared topics are navigation, not
proof that sources corroborate each other.

`npm run editorial:preview` creates a new tree under `/tmp`, copies only a verified
current public tree, including the six original approved manuscripts and two
approved Applied knowledge guides, two new approved engineering articles and the separate checklist resource, and
adds only the two permission-held derivative drafts. It serves on
loopback port 8766 with visible draft labels and noindex metadata. No inbox,
backlog or distribution document is served. Public build commands have no
include-drafts option. See [maintenance](maintenance.md) for exact commands and
how approval and source freshness are checked separately.

## Current engineering articles and release discovery

Prepared on 2026-12-01: [PUB-0019 — Audit logs and financial audit history](articles/PUB-0019.md)
and [PUB-0020 — When does an approval stop being effective?](articles/PUB-0020.md).
Both received [exact human approval](../decision-log.md#pub-0019-approval) on
2026-12-01; [PUB-0020's receipt](../decision-log.md#pub-0020-approval) records its
separate fingerprint. Their complete briefs, internal source-by-claim checks, alternatives and human
review instructions are in [the existing claim map](briefs.md#pub-0019-audit-logs-and-financial-audit-history).
Both use project-owned contract and acceptance artifacts, with original contributor
credit and AI assistance stated. Both are `approved` / `public` for local generation;
publication and revision dates remain null. The existing two derivative permission
holds are unchanged. Approval does not establish independent specialist validation,
financial execution or remote deployment.

PUB-0021 separately exposes the already published Core 2.1.0 release, using a
bounded `release` record with a confirmed publication event and canonical release
text. PUB-0004 and its Core 2.0.5 identity/GUID remain intact. The registry now has
22 records, 20 public eligible and two held; eleven approved article-format
readers comprise eight editorial manuscripts, two Applied knowledge guides and
one separate static checklist resource.
See [release maintenance](maintenance.md#register-an-already-published-core-release)
for the distinct release profile and omission checks. No new release was created.

## Static review checklist (FK22-M09)

[PUB-0022 — Auditability review checklist](articles/PUB-0022.md) supplies sixteen
source-linked, unscored questions, with uncertainty and consumer responsibilities.
The maintainer accepted its exact wording, printable HTML/canonical Markdown
design without JSON and contextual link from the auditability guide on 2026-12-01;
see the [bound receipt](../decision-log.md#pub-0022-approval). It is a separate
resource, not a third new flagship article or financial runtime. There are no
answer fields, storage, submissions or assessment grades. Actual publication and
revision dates stay null, and independent validation/deployment remain separate.
