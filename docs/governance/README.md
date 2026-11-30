# FinKore governance

FinKore is founder-led, with **Will Gittens (`@willgittens`) as the sole named
Lead Maintainer** in the local contributor policy and repository-wide CODEOWNERS.
He holds final integration authority. Contributors can propose, review and
challenge work without upstream write access. External specialists supply scoped
perspectives; they do not become project officers or approve the entire Core by
participating.

**Status:** M06 explanation and bounded refinements accepted on 2026-11-25;
see the [founder approval](../institutional/decision-log.md#m06-acceptance).
Descriptions of current authority below come from existing accepted policies.
The accepted refinements change no permissions, create no positions and introduce
no new financial approval system.

## Canonical responsibilities

This document is a reading guide to established governance, with a consolidated
responsibility matrix and FAQ. It does not replace the owning policies.

| Concern | Authoritative source |
| --- | --- |
| Participation, integration, compatibility and stable publication | [CONTRIBUTING](../../CONTRIBUTING.md), [specification conventions](../../spec/conventions.md) and [tool guidance](../tools/README.md). |
| Financial meaning | [CoreDoc](../coreDoc/core-doc.md), `/spec`, derived `/conformance`, then `/agentic`; institutional text cannot change them. |
| Research execution, evidence, review and correction | [Accepted methodology](../institutional/research-methodology/README.md) and collection-local instructions, schemas and curation. |
| Institutional direction and public claims | [Accepted positioning](../institutional/README.md), [communication policy](../institutional/communication-governance.md), [decision log](../institutional/decision-log.md). |
| Founder identity and professional claims | [Founder positioning](../institutional/founder-positioning.md) and [claim register](../institutional/founder/evidence-register.md); new M06 copy retains its own approval state. |
| Licensing and contributor rights | [Licensing](../../LICENSING.md), [contributor licensing](contributor-licensing.md) and [existing ADR](../decisions/ADR-0001-mpl-2-license.md). No new assignment or CLA is introduced. |
| Security-sensitive reporting | [SECURITY.md](../../SECURITY.md); do not expose exploitable details in public criticism. |
| Independence, conflicts and continuity | [Companion guidance](independence-and-continuity.md), preserving accepted methodology and current authority. |

The institutional, research, technical, community and release domains are functions,
not departments. One person may perform proposal preparation, editorial review,
integration and release work. Such overlap provides identifiable accountability
but does not create independent review or separation of duties.

## Who can do what

Anyone may suggest a question, contribute authorized work, provide evidence,
review an interpretation or challenge a requirement. A reviewer can recommend
acceptance without owning acceptance. A specialist's authority applies to the
agreed question, not automatically to unrelated financial or technical domains.
Participant consent concerns their material; it is not Core acceptance. Maintainer
integration concerns project use; it does not grant third-party publication rights.

Will currently owns institutional direction, consequential research priorities,
methodological decisions, repository maintenance, contribution integration,
normative acceptance within the published workflow, release decisions and correction
oversight. These are responsibilities reflected in existing contributor and
methodology documents. Actual GitHub merge/release access is a separate configuration
that M06 has not verified. The public role title remains Founder and Lead Maintainer.

## Responsibility matrix

**Responsible** performs or prepares work; **accountable** owns its project handling;
**review** identifies potential relevant functions; **approval** is the decision
boundary. Availability describes current evidence, not guaranteed capacity or
staffed positions. Automation can support work but never hold human accountability.

| Activity | Responsible / accountable | Relevant review | Approval authority | Automation boundary / current availability |
| --- | --- | --- | --- | --- |
| Institutional positioning | Maintainer prepares/coordinates; founder accountable. | Editorial, contributor and relevant specialist challenge. | Founder for consequential identity or positioning changes; routine wording follows ordinary review. | AI can draft/check references. Accepted M01 baseline exists; M06 assets accepted on 2026-11-25. |
| Research direction | Investigators propose; founder/maintainer accountable for project priorities. | Methodological and relevant domain perspectives. | Maintainer/founder for consequential scope; no standing research council. | AI suggests searches; execution depends on actual contributor capacity. |
| Research execution | Identified investigator/analyst; maintainer assigns accountable handling. | Source, technical and financial expertise as needed. | Findings retain local assessment states; use/publication has separate approval. | AI-assisted records exist; no assertion that every record has independent human validation. |
| Evidence evaluation | Attributed analyst; maintainer accountable for intended institutional use. | Competent claim-specific reviewer; external input where actually available. | Maintainer accepts bounded use, not source truth by decree. | Schemas/fingerprints check structure/freshness; they cannot determine financial truth. |
| Specialist coordination | Maintainer/identified coordinator; founder accountable for project representation. | Participant and relevant editorial/rights review. | Agreed participant permission plus maintainer selection. | Existing scoped accounts; no guaranteed specialist availability or permanent team. No automated contact authority. |
| Normative proposals | Any qualified contributor may prepare; maintainer accountable for handling. | Owning domain, CoreDoc alignment, compatibility and appropriate financial review. | Only existing specification-first acceptance path. | AI drafts coordinated artifacts; cannot infer undefined semantics or accept its own proposal. |
| Normative acceptance | Maintainer evaluates; lead maintainer accountable. | Appropriate competent review and unresolved objection assessment. | Lead maintainer under existing workflow; blocking defects resolved or excluded. | No automatic approval from a test, source count or specialist consultation. |
| Specification development | Contributor/maintainer prepares; maintainer accountable for integration. | Domain and compatibility review. | Maintainer after source-of-truth and coordinated artifact checks. | Existing language-independent artifacts; no new domains implied. |
| Conformance development | Contributor/maintainer prepares derived cases; maintainer accountable. | Requirement traceability, boundaries and defect sensitivity. | Maintainer; `/spec` defines expectations. | Local checks validate artifacts, not financial execution. |
| Financial implementation | Consumer's implementation team; consumer accountable. | Consumer-selected technical/domain reviewers. | Consumer's own governance. | No maintained financial implementation/runner here; FinKore acceptance cannot approve an external deployment. |
| Documentation | Contributor/editor prepares; maintainer accountable for project copy. | Source accuracy, attribution and public claims. | Maintainer; personal biography and consequential positioning retain founder review. | Generators synchronize selected readers; generated polish supplies no approval. |
| Publication | Editor/maintainer prepares; maintainer accountable for selection. | Participant/source rights, scope and channel-specific review. | Applicable rights holder/participant where required and maintainer for project use. | Separate authorized workflow; no third-party permission inferred from catalog registration or founder copy approval. |
| Release | Maintainer prepares; lead maintainer accountable. | Compatibility, blocking defects, coordinated docs and technical gates. | Existing maintainer release authorization. | `verify` plus separate stable-publication gate; no financial implementation execution or automatic release added. |
| Corrections | Anyone can report; analyst/editor prepares; maintainer accountable. | Owning scope and participant where representation/rights affected. | Maintainer under accepted correction protocol; normative changes use financial workflow. | Tools locate dependent claims; approvals/fingerprints are not silently renewed. |
| Community participation | Contributor supplies authorized work; maintainer accountable for integration and representation. | Open substantive criticism; licensing and attribution review. | Contributor owns submission choice; maintainer accepts integration. | Existing Issues/Discussions/PR routes; no new body, response SLA or automatic merge. |

## Decisions in proportion to consequence

Existing M03 review levels distinguish a small reversible edit from a public
financial claim. Consider consequence, reversibility, financial meaning, strength
of evidence, source rights and compatibility. A typo needs no governance dossier.
A changed financial result cannot be hidden inside an editorial change.

| Decision category | Handling and decision owner |
| --- | --- |
| Routine editorial | Source-backed focused edit and applicable checks; maintainer integration. |
| Routine engineering/tooling | Explain effect, scope and meaningful validation; maintainer integration. Tools remain domain-neutral. |
| Research classification | Attributed local record, actual source scope and counterevidence; analyst assessment and appropriate review, maintainer owns intended use. |
| Methodology | Use accepted method for ordinary work; substantive revisions need founder/maintainer review recorded in existing methodology decisions. |
| Consequential financial interpretation | State assumptions, impact and competent review; qualify or hold unsupported claims. Specialist input is not an automatic whole-Core approval. |
| Normative requirement | Domain problem → CoreDoc → specification/stable IDs → conformance/traceability → Agentic as applicable → coordinated review and verification → maintainer decision. |
| Compatibility | Owning specification policy classifies change and consumer migration; maintainer accepts the coordinated artifacts. |
| Institutional positioning | Existing accepted identity governs; consequential revision goes to founder and central institutional decision log. |
| Publication authorization | Check actual permission, attribution, channel and selection separately; participant and project approval are not interchangeable. |
| Governance | Describe actual authority first; proposed transfers or new positions require explicit founder acceptance and separately authorized remote implementation. |
| Release | Existing maintainer decision and release checks; do not infer release authorization from document acceptance. |

```mermaid
flowchart TD
  Founder[Founder and Lead Maintainer: direction and accountability] --> Scope[Question or proposal with context]
  Contributors[Contributors and community] --> Scope
  Specialists[Scoped specialist perspectives and practitioner accounts] --> Evidence[Evidence, alternatives and attribution]
  Scope --> Evidence
  Evidence --> Review[Relevant review proportional to consequence]
  Review --> Decision{Maintainer decision under owning policy}
  Decision -->|Accepted within scope| Work[Coordinated contract artifacts or non-normative publication]
  Decision -->|Rejected or deferred| Reason[Record rationale and uncertainty]
  Work --> Checks[Applicable artifact checks and publication authorization]
  Checks --> Consumers[Consumer-owned implementation and execution when applicable]
  Checks --> Feedback[Public feedback and correction]
  Reason --> Feedback
  Consumers --> Feedback
  Feedback -->|New evidence or defect| Scope
  AI[AI assists preparation and checks; no decision authority] -.-> Evidence
```

A public interpretation can remain non-normative. Relevant review may happen
before a proposal is fully formed, and an accepted decision can be reopened.
Consumer execution is not required to correct an editorial page and is not an
in-repository financial gate.

## Records, challenge and accountability

Reuse the owning Issue, PR, collection record, ADR or decision log. For a significant
decision, preserve its stable ID/context, proposal, evidence, alternatives, actual
reviewer/scope, responsible human, status, rationale, consequences, effective
version and reopening conditions. No second institutional record is required when
the canonical artifact already contains those elements. M06 positioning and
accepted refinements are recorded in the existing [institutional log](../institutional/decision-log.md#founder-and-governance-review-items).

Raise ordinary challenges through [CONTRIBUTING](../../CONTRIBUTING.md#contribute-knowledge)
with the exact claim/requirement ID, version, objection, relevant context and
public-safe evidence. New counterexamples, specialist disagreement, implementation
feedback, methodological defects or changed context can reopen accepted decisions.
Founder acceptance does not make a claim immune to criticism. Use the established
[correction protocol](../institutional/research-methodology/governance-and-review.md#criticism-and-correction)
to preserve history, assess impact, record rationale and update dependent uses.
Security-sensitive matters follow SECURITY.md; its private channel must actually
be operational. No response time or outside appeals panel is promised.

## Governance FAQ

1. **Who owns and maintains FinKore?** Will is its identified founder and lead
   maintainer. The GitHub namespace and CODEOWNERS establish project responsibility,
   not exclusive ownership of every contribution. Existing licenses and contributor
   rights remain in force; no new legal entity is asserted.
2. **Who makes final technical decisions?** The lead maintainer retains final
   integration authority under CONTRIBUTING and the specification-first workflow.
   Remote permissions are configured separately and were not audited here.
3. **Can contributors challenge an accepted rule?** Yes. Supply the precise
   requirement, context and counterevidence through existing routes. Exploitable
   defects need private handling. An accepted rule can be corrected compatibly or
   through an explicitly versioned change.
4. **Do financial specialists approve the Core?** Scoped specialist input informs
   review. It does not automatically constitute contract-wide approval. Pending
   consultation alone is not a blanket release block; demonstrated blocking defects
   still require resolution or exclusion.
5. **Does the founder independently validate every finding?** No such evidence
   exists. Founder/maintainer accountability, investigator work, AI assistance and
   independent specialist validation are distinct states.
6. **How is AI-assisted work reviewed?** Use the accepted AI safeguards, real
   source checks and appropriate human responsibility for intended use. Another
   model or agent is not independent human financial review.
7. **How are external contributors credited?** Preserve source authors, upstream
   code, participant voice, analysis, translation, editing and review as distinct
   contributions. Integration cannot turn those into exclusive founder authorship.
8. **How are disagreements handled?** Preserve evidence and objections, investigate
   the owning layer and record the maintainer disposition and remaining uncertainty.
   No independent dispute body or guaranteed response time is established.
9. **Does FinKore represent the founder's employer?** Personal project participation
   and a job do not by themselves establish endorsement or affiliation. No employer
   or client authorization is asserted, and no confidential work belongs here.
10. **What does a paid consultation establish?** Only the actual engagement and
    stated scope, when supported and authorized for disclosure. Payment alone proves
    neither independence nor certification; M06 establishes no payment history.
11. **What happens if a published finding is wrong?** Apply the accepted correction
    protocol, qualify materially unsupported use, preserve appropriate history and
    update affected publications through their authorization paths. Financial changes
    also follow compatibility and coordinated artifact review.
12. **Can governance grow?** Yes, through an explicit proposal grounded in actual
    participation and capacity. Domain reviewers or maintainers are future functions,
    not current appointments. Roles and remote permissions change only through their
    actual approval and implementation paths.

## Observed local configuration

CODEOWNERS is repository-wide `* @willgittens`; M06 leaves it unchanged.
CONTRIBUTING documents desired Rulesets, checks, access review and private reporting.
Those instructions do not prove activation. No authenticated GitHub connector,
CLI or API token was available for a settings inspection. Branch protection,
merge/release access, backup administrators and the private-reporting form remain
unverified. No remote change was attempted. Future access verification should
follow the existing manual instructions; this is a read-only recommendation,
not a new permission or governance transfer.
