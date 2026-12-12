# FinKore governance

Will Gittens (`@willgittens`) is FinKore's Founder and Lead Maintainer. He owns
final integration, research direction, institutional decisions and release
authorization under the existing policies. The founder accepted the
[M06 governance explanation](../institutional/decision-log.md#m06-acceptance) on
2026-11-25.

## Canonical responsibilities

[CONTRIBUTING](../../CONTRIBUTING.md) owns participation, integration and
publication procedure. [CoreDoc](../coreDoc/core-doc.md) and the
[specifications](../../spec/README.md) govern financial meaning. Conformance and
Agentic metadata derive their authority from those sources. The
[research methodology](../institutional/research-methodology/README.md) and
collection-local records govern investigation and evidence.

Use the [institutional index](../institutional/README.md) for accepted
positioning, [founder evidence](../institutional/founder/evidence-register.md)
for personal claims, and [licensing](../../LICENSING.md) and the
[licensing ADR](../decisions/ADR-0001-mpl-2-license.md) for reuse. Separate
[contributor licensing guidance](contributor-licensing.md) tracks open questions.

## Who can do what

Anyone can propose a change, challenge a claim or submit authorized evidence.
An attributed contributor prepares the work. Reviewers assess the agreed scope
and can recommend a decision. A participant controls permission to reuse their
contribution where applicable. The maintainer decides FinKore's integration and
use. AI can assist preparation and checks, with human accountability and
attribution recorded under the owning policies.

<a id="responsibility-matrix"></a>

## Decisions in proportion to consequence

Consider financial impact, evidence, reversibility, compatibility and source
rights. Use the existing owner and record for each decision.

| Change or decision | What to bring and who decides |
| --- | --- |
| Routine wording, links or tooling | Make a focused source-backed change and run the applicable checks. The maintainer integrates it through ordinary review. Repository tooling validates artifacts. |
| Evidence, interpretation or research method | Record actual source access, assumptions, attribution and counterevidence. The investigator records the assessment, and relevant reviewers examine the specific claim. The maintainer owns project use and consequential research scope or method changes under the accepted methodology. |
| Financial behavior or compatibility | Follow the [specification-first workflow](../../CONTRIBUTING.md#compatibility-and-coordinated-review) from CoreDoc through requirements, cases, traceability and applicable Agentic metadata. State compatibility and consumer impact. The lead maintainer decides after applicable review and verification. Consumers own implementation, execution and deployment. |
| Institutional, personal or governance wording | Use the accepted identity for routine copy. Consequential positioning, personal claims, new roles and transfers of authority require founder review. Changes to remote authority also require explicit authorization for implementation. |
| Source or participant reuse | Confirm the rights, scope and attribution with the appropriate owner. A maintainer's selection covers project use within those permissions. |
| Publication or distribution | Clear source rights and record the scoped human approval and exact content receipt under [editorial policy](../institutional/editorial/policy.md). Authorization for the actual channel and publication event is separate. |
| Release | The maintainer reviews compatibility, resolves or excludes demonstrated blocking defects, runs the applicable [publication gates](../tools/README.md#stable-publication-gate), and decides on the release. Record remaining limits and pending specialist consultations for the accepted scope. |
| Correction | Keep the original identity and history. Assess impact, record the disposition and review dependent uses through the owning [correction protocol](../institutional/research-methodology/governance-and-review.md#criticism-and-correction). Use the financial workflow for changed behavior. |

## Records, challenge and accountability

Use the owning Issue, PR, collection record, ADR or decision log. For a material
decision, retain its stable ID, context, evidence, alternatives, actual review
scope, responsible human, decision and rationale, effective version, consequences
and conditions for reopening. Keep disagreement and uncertainty available with
the relevant records.

For a challenge, include the exact claim or requirement, version, context and
public-safe evidence via [CONTRIBUTING](../../CONTRIBUTING.md#contribute-knowledge).
Use [private security reporting](../../SECURITY.md) for potentially exploitable
defects. Independent external review means an actual scoped assessment by an
identifiable reviewer. The project makes no guarantee of reviewer availability,
response times or an outside appeals panel.

## Governance FAQ

- **Who owns the work?** Project and integration responsibility follows
  CONTRIBUTING and CODEOWNERS. Authors, participants and contributors retain
  their rights under the applicable license or agreement. Preserve separate
  source, translation, editing, analysis, review and AI attribution.
- **How are independence and continuity handled?** Disclose relevant
  employment, funding and commercial relationships, protect confidential work,
  and record the actual scope of paid or independent consultation. See
  [independence and continuity](independence-and-continuity.md) for boundaries
  and possible future participation. Where one person prepares, reviews and
  integrates a change, the record identifies that responsibility.

## Observed local configuration

[CODEOWNERS](../../.github/CODEOWNERS) assigns repository-wide review to
`@willgittens`. [The contributor policy](../../CONTRIBUTING.md#manual-github-configuration)
specifies desired GitHub review, access and private reporting settings.
The M06 review examined local files. Authenticated branch protection,
merge and release access, backup administration and private reporting were
outside its verified scope.
