# Editorial policy and workflow

**Status:** Accepted with M08 on 2026-11-26; [acceptance record](../decision-log.md#m08-acceptance).
It applies the accepted
[institutional claims policy](../communication-governance.md),
[research methodology](../research-methodology/README.md) and
[governance responsibilities](../../governance/README.md); it replaces none of them.

## Mission, voice and boundaries

Publish useful investigations of financial software behavior, explain assumptions,
preserve professional knowledge and invite precise criticism. Lead with the
reader's question. Explain one concrete observation before introducing the project.
Prefer direct prose, accurate headlines, inspectable sources and context over
corporate promotion, artificial controversy or unsupported certainty.

Institutional voice describes accepted project work. Analytical voice makes the
editorial inference explicit. Contributor voice belongs to its named speaker.
Founder voice needs an intended founder author and actual approval of personal
statements; project integration does not prove an autobiographical claim. The
initial collection uses an institutional editorial byline with separate source
credits and visible AI assistance. An AI assistant is not an accountable approver
or an independent specialist.

Subjects need a meaningful financial-software relationship: amounts, state,
controls, domain modeling, verification, architecture, history, method and
knowledge preservation. General technology news, financial/investment advice,
employer anecdotes, commercial availability and unrelated AI commentary are
outside this editorial scope. Deferred financial domains remain deferred.

## Publication types

Shared metadata includes stable PUB identity, title/question/summary, source
locators and hashes, audience, language, authors/credits, actual access/evidence
limits, permissions, status, related reading and nullable publication/revision
dates. Review follows consequence rather than an assertion of staffed departments.
Every type uses the common correction policy below.

| Type | Purpose and audience | Required source/evidence | Review, format and channel fit |
| --- | --- | --- | --- |
| Research finding | Explain one investigated result to practitioners/researchers. | Canonical finding, conditions, observation versus inference, counterevidence. | Source/method review; question-led article; website and focused discussion. |
| Code comparison | Explain a policy or observable difference to engineers/domain readers. | Exact project edition/commit, inputs, profile, observed/static/executed distinction. | Technical review, upstream credit and limits; comparative article; website, selected technical adaptation. |
| Academic insight | Connect a source result to an engineering question. | Original citation, actual reading extent, method context and interpretation. | Source review, quotation rights, no invented equation validation; website, research discussion. |
| Legacy interview | Preserve a participant's original professional account. | Approved canonical text, identity, context and omission notes. | Participant publication scope plus project selection; existing interview renderer; only approved distribution. |
| Legacy insight | Analyze a historical lesson without rewriting the interview. | Authorized original account, separate historical claim and modern inference. | Derivative/excerpt rights, attribution/context review; article, selected professional discussion. |
| Expert perspective | Present a scoped specialist contribution. | Actual authorized report/statement, expertise context, assumptions and limits. | Participant permission and relevant domain review; report or attributed article. No category is populated to fill a quota. |
| Cross-disciplinary investigation | Examine one shared question through different source types. | Explicit complementary/conflicting perspectives and typed relationships. | Claim-specific review; article with source separation; website/discussion. Multiple sources do not establish independence. |
| Engineering deep dive | Explain a concrete technical/financial decision. | Governing requirements, examples, assumptions and observable alternatives. | Technical/financial review proportional to claim; detailed article; website/DEV adaptation. |
| Technical case study | Show a documented problem, choice and inspectable outcome. | Actual artifacts/history, attributable responsibility, alternatives and unmeasured outcomes. | Architecture/attribution review; case narrative; website/professional channel. Founder promotion is not the purpose. |
| Methodology | Explain how an investigation or correction works. | Accepted method and a real bounded case. | Method/source review; teaching article; website/research community. No claim that another model is independent validation. |
| Open question | Invite a specific missing perspective without manufacturing an answer. | Known evidence, uncertainty, affected context and useful contribution criteria. | Scope review; short article/discussion; public-safe feedback via existing routes. |
| Founder essay | Personal, specific reflection by an intended founder author. | Supported experience, approved personal voice and preserved external credit. | Founder approval and rights checks; flexible essay/professional post. Guidance exists; none is fabricated for M08. |
| Project update | Explain a meaningful release, research change or transparency observation. | Actual artifacts/date; canonical metric definitions and snapshots where used. | Scope review; concise contextual article, not copied release notes or a change-volume celebration. |

Research updates, accessible release articles and transparency reports are project
updates with different source requirements, not independent sub-brands. No empty
public type/category page is generated. Exact type values are in the schema.

## Lifecycle and authority

Knowledge asset → candidate → brief → evidence review → draft → proportional
technical/method/attribution review → founder approval → eligible public artifact
→ separately authorized publication → separately authorized distribution → feedback.
A missing permission diverts the draft to `awaiting_permission`; requested changes
return it to drafting. `approved` does not mean deployed or published.

The machine transitions are declared in `TRANSITIONS` in the editorial module.
New articles cannot jump from draft to published. Public visibility requires a
public-eligible status, cleared permission, a human approval reference and a
content fingerprint bound to that publication ID in the referenced decision
section. The fingerprint covers body, consequential metadata, source hashes and
relationships. A changed claim, source receipt or author requires renewed review;
a generator cannot renew it. Existing M07 readers are a bounded, explicitly
registered reuse path, not a bypass available to a new article.

| Action | Responsible role / approval |
| --- | --- |
| Propose or draft | Contributor/editor; AI can assist using canonical inputs and a brief. |
| Interpret research | Attributed analyst; reviewer checks the intended claim and actual reading scope. |
| Check technical/financial statements | Relevant competent reviewer proportional to consequence. Current M08 checks are internal; unavailable specialist review is stated. |
| Use an interview/specialist contribution | Participant/rights scope and project selection are both required. Existing reader availability does not authorize a new excerpt or platform. |
| Approve project article/voice | Founder/lead maintainer records the exact scope and reviewed fingerprint. Personal first-person wording needs its own supported approval. |
| Publish or distribute | Explicit authorization for the actual channel/action. Approval of prose is not an instruction to upload, post, merge or contact anyone. |
| Correct a claim | Editor prepares; maintainer handles disposition under the owning correction policy. Normative changes use specification-first governance. |

No role is asserted to be separately staffed. Existing policies for conflicts,
paid involvement and affiliations remain; M08 invents no sponsorship or independence
fact. The approval ledger records a human decision, not an authenticated signature
or proof of third-party consent.

## Evidence-backed writing and review checklist

Use the [briefs](briefs.md) and [templates](templates.md). For each significant
claim locate the source, version and passage/record; identify the inference and
what could falsify it. Preserve actual access, counterevidence and uncertainty.
A reconstructed or hypothetical example must be labeled. An acceptance vector is
an expectation; a static test read is not execution. Do not quietly replace a
historical Code interpretation with later execution observations.

Before approval, review:

- Does the headline and opening accurately state the reader's question/value?
- Are the important claims traceable and conditions, units and editions preserved?
- Are examples mathematically consistent with the owning specifications, with
  observed, published-vector and hypothetical examples distinguished?
- Are source authors, analyst interpretation, founder responsibility, translations
  and AI assistance credited accurately?
- Are permission, privacy, financial scope and any unresolved specialist review explicit?
- Are counterevidence, normative relationship and correction/reopening conditions visible?
- Do metadata, dates, public visibility, topic/related links and distribution drafts
  describe the same bounded publication?

Do not make every paragraph a disclaimer. Put recurring status/attribution facts
in the evidence profile and retain material conditions next to the claim.

## Corrections, withdrawal and citation

Typos and editorial clarifications preserve identity. Source-reference, technical,
financial-interpretation, material-finding and attribution corrections require
appropriate review. Material changes carry a dated visible notice explaining
what changed and why, plus downstream review under the existing M03 protocol.
Retain the original publication date; record a meaningful revision date only when
known. The same PUB ID and feed GUID remain. No correction becomes a new article
merely to inflate activity.

A superseded article identifies its public successor and preserves historical
value with context. A withdrawn **article** retains its URL and a reviewed
metadata/notice tombstone while hiding its old body and leaving the feed. A stale
unregistered `article-` or `topic-` output fails generation instead of remaining
silently accessible. Existing interviews, findings and other registered readers
must use their owning correction/withdrawal path; this module rejects applying
article-only states to them. Remote cleanup always requires the authorized
hosting procedure; a local tombstone is not deployment evidence.

Suggested citation: author/editorial byline; title; PUB identity; actual date if
recorded; canonical URL; meaningful revision if applicable. No DOI or indexing is
claimed. Cite original research for its conclusions and FinKore for its own
interpretation. Existing [licensing](../../../LICENSING.md) and third-party rights
remain; public access is not a blanket reproduction license. Use CONTRIBUTING's
specific-claim/counterevidence route; sensitive information follows SECURITY.md.

## Cadence, series and measures

The [10-week backlog](backlog.json) proposes at most one substantial article per
fortnight after authorization and actual capacity. It is a ceiling/planning aid,
not a weekly promise. Permission/specialist holds are real; reserve articles or
skipped windows are preferable to rushed output. Evergreen explanations,
version-specific comparisons and historical accounts retain distinct relevance.

The accepted optional series labels are: **Financial Rules Are Not
Obvious** (PUB-0009/0012), **From Research to Rules** (PUB-0014, without implying
a normative outcome), and **Open Questions** (PUB-0016). Other proposed names
overlap and need no independent identity. The labels are accepted for optional use; no series or publication date has been
announced. Topic navigation works without activating a series brand.

Public measures continue to come from M05. Existing `legacy.interviews`,
`code.selected_comparisons` and `research.publications` have different counting
units; none counts new M08 articles or proves quality. New article-by-PUB,
correction and topic measures are candidate definitions for the existing metric
registry, pending founder selection and M05 review. No parallel public counter
or registry is introduced. Internal workflow status/inbox counts are operational
triage, not public authority metrics. Reach, reads, social engagement, citations,
professional feedback and independent validation remain distinct and unavailable
without actual observations/authorization; no analytics is added.
