# Founder page content and maintenance

**Current reader:** Since the maintainer's 2026-12-06 consolidation request,
`about.html#who` presents the accepted short biography and optional professional
background/work. The old `founder.html` URL forwards to that section. The historical
M06/M07 specifications below still own their accepted assets and filtering limits;
the presentation move adds no personal claim or independent validation.

**Implementation-ready content specification accepted on 2026-11-25** under the
[M06 approval](../decision-log.md#m06-acceptance). M07 implemented the static `founder.html` reader. The 2026-11-27
[professional-profile integration](../decision-log.md#founder-professional-profile-integration)
selects the approved career narrative and the founder-supplied current focus.
Delivered M06 module/asset wording is accepted; existing role, project descriptions and profile link retain their
prior scope. Future personal wording, participant reuse and external publication
actions retain their own approval/authorization requirements.

## Purpose and reading order

The page should let a visitor identify the accountable person, inspect relevant
work and understand its limits without reading a complete biography first. The
existing route is `founder.html`; sources and templates own its local generation.
Use the existing brand assets and a reviewed portrait if appropriate; this milestone
grants no new image rights or personal data. Keep the initiative's own purpose
and evidence routes accessible alongside its founder.

Current reading order: professional introduction → approved career progression →
current expertise → inspectable FinKore contributions and case sources → optional
project perspective → professional connection. The original content modules below
retain their responsibilities; they do not become separate screens. No personal
productivity counter is proposed.

## Content modules

Module wording below is accepted under FOUNDER-D002/GOV-D001 as applicable;
BIO-FIRST is accepted under FOUNDER-D003. The table states the
canonical source, relevant contribution, metric and attribution boundary for each.
A metric reference is an optional project-context ID, never a personal score.

| Module / content purpose | Canonical copy and evidence | Selection, metric, attribution and display constraint |
| --- | --- | --- |
| PAGE-INTRO / name, role, professional positioning | Will Gittens; existing Founder and Lead Maintainer role; BIO-PROFILE Introduction in [assets](communication-assets.md), supported by FOUNDER-C031/032 and the existing role. | Role source is accepted; M06 positioning wording accepted. Give an immediate selected-work link, not a title stack. |
| PAGE-ORIGIN / why FinKore exists | Objective project-history copy below; [origin chronology](evidence-register.md#recorded-project-evolution), accepted M01 identity. | Initial project and specification history, KI-FOUNDER-0001. No invented personal incident; BIO-FIRST accepted for the project perspective. |
| PAGE-BACKGROUND / relevant professional context | BIO-SHORT or BIO-MEDIUM, [background limits](evidence-register.md#professional-background-and-clarification-items). | BIO-FINANCE-FIRST now supplies the explicitly approved career progression; BIO-PROFILE supplies the requested current professional focus. Names remain excluded; duration is limited to the newly supplied more-than-two-decades self-description. No career timeline inferred from Git. |
| PAGE-QUESTIONS / what the founder investigates | Questions copy below; cases A/C/D and current Core scope. | 0003/0005/0007. Interests are project questions, not a credential in every discipline. No metric needed. |
| PAGE-WORK / selected contributions | [Public portfolio selection](README.md#inspect-the-work) backed by canonical KI-FOUNDER entries. | Six IDs listed below. Show title, bounded founder role, concrete outcome, source and limit; do not render all inventory counts as personal output. |
| PAGE-ENGINEERING / knowledge to explicit behavior | [Case A](case-studies.md#case-a-financial-domain-complexity) and M03 source-to-case example. | 0003; optional `spec.requirements` or `conformance.vectors` only as project context from M05 manifest. Never label these “tests passed”. |
| PAGE-DISCIPLINES / working with other perspectives | Collaboration copy below; cases D/E, original participant assets and consent limits. | 0006/0007. Credit Elaine Richardson, Otilia Borges and Vandeir Silva for their own accounts. Link existing assets; no new profile/quote reuse inferred. |
| PAGE-LEADERSHIP / technical direction | [Canonical positioning](../founder-positioning.md), case B and [responsibility matrix](../../governance/README.md#responsibility-matrix). | 0002/0010/0011/0012. Describe current function without implying a team, board or academic post. |
| PAGE-PUBLIC-WORK / published work and history | Public-work copy below; canonical portfolio, [research](../../../experts/research/README.md), [release history](../../releases/README.md). | Distinguish project artifacts, founder integration, original research and participant interviews. There is no verified founder-authored article bibliography or speaking history to populate automatically. |
| PAGE-GOVERNANCE / authority and accountability | Governance copy below; [public governance](../../governance/README.md) and accepted correction protocol. | Final integration policy is established; M06 refinements are accepted under GOV-D001/002. Link challenges/corrections. No personal independent-validation badge. |
| PAGE-CONNECTION / professional connection | Existing homepage [LinkedIn destination](https://www.linkedin.com/in/will-gittens/), contributor routes. | FOUNDER-C020. “Professional profile” or “Connect with Will”; no email scraped, availability announcement, employer logo or consulting CTA. |

## Accepted module copy

### Origin

FinKore began with explicit financial behavior and language-independent
specifications. Its development added portable acceptance cases, knowledge
collections and ways to inspect the context behind a rule. Will's founder role
carries responsibility for that direction, while the project preserves the
separate contributions of people, publications and software sources.

FOUNDER-D003 is accepted. M07 can additionally use BIO-FIRST from its canonical
asset, with the exact accepted wording. Do not assemble a new personal quote from
these institutional sentences.

### Questions

What changes when a monetary amount is rounded? What exactly does an approval
cover? Which facts must survive a correction? FinKore's work makes those questions
explicit and compares evidence from implementations, publications and professional
accounts. Useful findings can explain a limitation or preserve a question without
creating a new financial requirement.

### Collaboration

A useful engineering foundation needs context that software alone cannot supply.
FinKore's Legacy Archive and Reviews preserve particular professional accounts,
with the speaker's knowledge distinguished from editorial analysis. The founder
maintains project direction and integration; contributors retain credit for what
they bring and the limits of what they reviewed.

### Technical direction

The current repository publishes a language-independent contract and maintenance
tools. Consumers own their implementations and execution. Will's maintainer
responsibility includes preserving that boundary, reviewing proposed changes and
keeping consequential decisions and their limitations open to scrutiny.

### Public work

Explore a financial behavior case, a contextual implementation comparison or an
approved practitioner account. The contribution portfolio links these assets to
maintainer responsibility and recorded history. Original source authorship,
participant experience, AI assistance and project integration remain distinct.
Release history describes the project's evolving contract and scope.

### Governance

Will Gittens retains final integration authority under FinKore's contributor policy.
Anyone can propose a change or challenge an interpretation through the existing
routes. Financial behavior follows specification-first review and compatibility
rules. Founder acceptance is a project decision; independent review and participant
permission require their own evidence.

### Connection

Connect with Will through the professional profile already linked by FinKore,
or use the contributor routes to discuss a specific question about the work.

## Portfolio model and public filtering

Canonical portfolio records remain Markdown under
[founder-contributions.md](../knowledge-inventory/founder-contributions.md).
The M02 inventory already supplies structured knowledge-asset identities and
relationships, and the M05 manifest supplies current metric values. A second
founder JSON catalog would duplicate those stores without a demonstrated renderer
requirement. M06 therefore adds no structured catalog, personal-data store,
API or automatic extraction pipeline.

The explicit candidate public selection is KI-FOUNDER-0003, 0002, 0005, 0007,
0006 and 0012, in that order. Their six cases and competency IDs resolve through
the existing portfolio; M07 can map these stable references into its chosen build
format using the accepted M06 copy. Do not parse arbitrary claim-table rows or every
paragraph of this institutional package into public content.

Before a module is published, M07 must check the recorded asset decision and intended
channel, original artifact availability, bounded founder role, source/participant
attribution and rights, AI disclosure where material, and current metric availability.
An absent or pending biography approval means hold that module or use a separately
accepted narrower role statement. Never substitute invented career detail. Exclude
unapproved professional claims, confidential employment data, private communications,
unpublished biography modules, restricted specialist information, internal commercial
planning, personal financial details and unsupported contributions. Being committed
or schema-valid does not approve publication.

Metrics, when useful, are read from `/data/metrics.json` in the deployed Learn tree,
using the [M05 schema and availability rules](../metrics/website-and-history.md).
They describe project scope. Unknown values stay unavailable; no raw-catalog
recalculation, personal total or stale cached zero is permitted. History starts
with an actual baseline, not an invented founder growth series. New data will not
by itself approve a new headline or biography.

## Living content and maintenance

The maintainer curates a small selection when a meaningful contribution, correction,
release or approved collaboration warrants it. New research/publications and interviews
link to their canonical sources and current permissions; new methodological decisions
link to the existing log. Do not promote every commit or automatic metric change.
An updated biography, career fact or public role goes through its actual founder
approval and propagates from the canonical asset. Governance changes follow the
owning contributor/decision record; no website text can transfer authority.

M07 should implement accessible navigation, clear evidence links, readable mobile
layouts and progressive disclosure under its own design scope. Recheck the actual
public artifact and approval state before deployment. M08 can develop case articles
with correct bylines; M09 can test the intended interpretation with real outside
readers. M06's internal audience simulation is not that external feedback.


## Approved career-background supplement

The founder accepted the employer-free career narrative on 2026-11-26; see the
[approval and removal scope](../decision-log.md#founder-career-background-acceptance).
Use an explicit BIO-FINANCE variant from the [canonical assets](communication-assets.md#bio-finance-financial-software-background)
when selecting career context for a reader. Preserve progression and front-end
scope; employer/client names and identifying references are excluded from both
copy and maintained supporting Markdown. The 2026-11-27 request now explicitly selects BIO-FINANCE-FIRST for career
context on the Founder reader; BIO-FIRST remains available as the accepted project
perspective. Remote publication remains separate.


## Current professional-profile selection

The opening and six focus cards select only the named sections of BIO-PROFILE:
Introduction; Front-end architecture; Financial workflows; Legacy modernization;
AI-assisted engineering; Technical leadership; Product environments. The career
section uses BIO-FINANCE-FIRST. FinKore connection and Professional connection
supply project context and the existing professional-profile link's invitation.
Unselected paragraphs and future private/profile drafts are not discovered.

The page preserves the six selected KI-FOUNDER contributions and their existing
anchors, presents the M06 personal project perspective in native disclosure, and
keeps project roles and external source attribution clear. Profile-specific search
uses rendered public text so the technology/leadership focus remains discoverable.
No new analytics, form, outbound contact mechanism, image or financial behavior
is introduced. Regenerate with the existing asset/build workflow and review
390/768/1440px layouts, keyboard access and enlarged text before completion.
