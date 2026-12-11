# Contributing to FinKore

You can help investigate financial software knowledge, preserve professional
experience or improve the technical foundation. Contributions are welcome from
engineers, researchers, financial professionals and people with historical or
operational knowledge. You do not need to write code to participate.

Useful technical contributions include:

- Clarifying documentation, fixing a link, or improving a reading path.
- Reviewing a requirement for ambiguity or inconsistency with CoreDoc.
- Reporting an undefined result with explicit inputs and its financial impact.
- Adding portable acceptance cases for existing requirements, including failure,
  boundary, and mutation-sensitive cases.
- Improving the domain-neutral tools that validate repository artifacts.

FinKore is specification-first. Consumer financial implementations and execution
tools belong in consumer repositories.

## Contribute knowledge

On the [GitHub project](https://github.com/willgittens/FinKore), choose Discussions
for a research question, professional perspective or early idea, and Issues for
an ordinary defect, evidence correction or bounded proposal. Existing routes support:

| Contribution | A useful starting point / what to include |
| --- | --- |
| Implementation evidence | [Code Evidence](experts/code-evidence/README.md): repository, exact edition/commit, function or case, inputs/context and actual inspection or execution extent. |
| Academic source recommendation | [Research](experts/research/README.md): title, author, source URL/identifier, relevant question and what you have actually read. A recommendation is not a validated finding. |
| Historical experience | [Legacy Archive](experts/legacy/README.md#share-your-story): use the existing interview invitation; keep confidential details private and review the proposed publication. |
| Specialist perspective | [Reviews](experts/reviews/README.md): identify the question, relevant domain/context, expertise and limits of the contribution. An invitation does not constitute a review engagement. |
| Contradictory evidence or correction | Link the exact claim/source ID and locator, explain missing context or disagreement, and provide public-safe counterevidence. |
| Methodological criticism | Refer to [current practices and accepted methodology](docs/institutional/research-methodology/README.md); distinguish a demonstrated problem from a suggested new process. |
| Documentation or financial contract work | Follow the technical workflow below; behavior proposals need existing specification-first review. |

Distinguish original statements, direct observations and your interpretation.
Record source identity, version, actual access/reading extent and uncertainty.
For code, tests read statically are not tests executed; for literature, a catalog
entry is not a paper read. Existing collection formats and instructions remain
canonical. No new finding or proposed methodology becomes accepted merely because
it appears in a Discussion, Issue, generated index or contribution.

Use material you are authorized to share, preserve attribution and identify
translation, editing, relevant interests and permission uncertainty. Public
availability does not automatically authorize republishing a paper, interview or
private exchange. Maintainer review, source/participant approval and editorial
selection remain separate. No response time, specialist availability or new
community program is promised. For exploitable findings, use
[the Security Policy](SECURITY.md), rather than a public template.

The [accepted common correction protocol](docs/institutional/research-methodology/governance-and-review.md#criticism-and-correction)
explains how objections and dependent claims can be tracked while preserving
history; methodology 0.1.0 is accepted for prospective adoption. Existing collection review
and maintainer authority continue to apply.

For a bounded external evaluation, choose one of the
[scoped review packages](docs/institutional/relaunch/review-packages.md).
The [feedback process](docs/institutional/relaunch/feedback-and-recognition.md)
preserves actual scope, criticism, consent and dispositions. Public submissions
do not automatically authorize separate quotation, named publication attribution,
research reuse or future contact. Do not include private contact information.

## Make your first contribution

1. Choose one concrete problem. A confusing paragraph or broken link can be a
   small first change; explain what the reader needs to understand.
2. Read the relevant sources using the repository map below. For financial
   behavior, read CoreDoc, the owning specification, related manifest-listed
   vectors and traceability, then applicable Agentic metadata.
3. Use Issues on the [GitHub project](https://github.com/willgittens/FinKore) for
   ordinary defects and concrete proposals, and Discussions for questions or
   early ideas. Discuss behavior changes before selecting new semantics. A small
   editorial fix can go directly to a Pull Request. Potentially exploitable
   findings follow the [Security Policy](SECURITY.md) privately.
4. Fork the repository, clone your fork, and create a focused branch, for example
   with `git switch -c docs/clarify-reading-path`.
5. Make the change in its canonical source. For a Markdown source that feeds
   Learn, regenerate the HTML and include both source and output in the same PR.
6. Run the checks below and review the diff, including generated content. For
   Learn changes, review desktop and mobile reading, keyboard navigation,
   section links, tables, code, and horizontal overflow.
7. Push your branch to your fork and open a Pull Request into `main`. Explain
   the problem, resulting behavior or wording, affected requirements when
   applicable, and validation performed. Link any related Issue and respond to
   review comments.

### Find the source

| Directory | Responsibility |
| --- | --- |
| `docs/coreDoc/` | Foundation-level financial obligations and their governance metadata. |
| `spec/` | Precise normative behavior, stable requirement IDs, invariants, and portable errors. |
| `conformance/` | Manifest, schemas, portable acceptance cases, consumer guidance, and traceability. |
| `agentic/` | Canonical operation semantics and safety metadata for machine clients. |
| `experts/` | Non-normative implementation observations, academic readings, approved interviews and specialist perspectives. |
| `docs/institutional/` | Accepted positioning and separately labeled inventory/methodology proposals, claims and approval records. |
| `docs/tools/` | Domain-neutral maintenance tools, their tests, and verification guidance. |
| `learn/` | The public introduction, generated document readers, and local presentation assets. |

Edit canonical Markdown before regenerating its Learn reader. The
[source-to-reader table](docs/tools/README.md#markdown-sources-and-learn-readers)
lists the mappings. `learn/index.html` is generated by the portal renderer and retains a marked
CoreDoc index from `docs/coreDoc/core-doc.md`; update canonical sources or the
owning renderer. For publication drafts and source/approval checks, follow
[editorial maintenance](docs/institutional/editorial/maintenance.md). Other generated readers are updated through their
Markdown sources or renderers, not by editing the output HTML.

### Set up and verify

The maintenance tools require **Node `>=24.11.0 <25`**. Check your runtime first:

```bash
node --version
npm --version
```

If the runtime is missing or outside that range, follow the
[supported Node setup](docs/tools/README.md#supported-node-setup), including the
repository-local `.tools` option, before running npm commands.

For a source that feeds Learn, run this workflow from the repository root:

```bash
npm ci --no-audit
npm run learn:build
git diff --check
git diff
npm run verify
```

Review the generated diff before submitting it with the source. For changes
that do not affect Learn sources, CSS, or renderers, omit `npm run learn:build`.
Each full build refreshes the CSS cache version across all Learn pages; include
those generated URL changes when submitting a CSS-only update too.
See [editing Learn pages](docs/tools/README.md#editing-learn-pages) for details.

The same `npm run verify` command runs locally and in GitHub Actions. It checks
published artifacts and maintenance tools; it does not execute financial
operations against a consumer implementation. Run `npm run dependencies:audit`
as a separate network-backed dependency review when the release or maintenance
task requires one.

### Editorial fixes and behavior proposals

An editorial correction improves wording or navigation while preserving every
observable result, stable identifier, and CoreDoc evolution field. Follow
SPEC-COMPATIBILITY-011 and synchronize any affected Learn readers.

Specification IDs in current specifications, conformance/Agentic guidance, and
selected contributor/consumer guides are checked against normative definitions.
Keep deliberate invalid-ID examples in literal code blocks and keep historical
or proposed requirements clearly separate from current references. See the
[reference-check scope and syntax](docs/tools/README.md#specification-requirement-references);
passing it does not establish that the cited requirement explains an outcome.

A behavior proposal begins with the domain problem and CoreDoc alignment. State
the inputs, current requirement, expected observation, and financial or control
impact. If the result is undefined, report the gap rather than choosing semantics
from a fixture or a language default. Follow the coordinated review below before
changing portable expectations.

## Open contributions and maintainer authority

Anyone may fork FinKore, open Issues, participate in Discussions, propose
modifications, review and challenge specifications, and submit Pull Requests.
Lead maintainer `@willgittens` retains final integration authority.

The [governance overview](docs/governance/README.md) consolidates current decision
responsibilities, review limits and correction routes; this contributor policy
and the owning financial/research documents remain authoritative. M06 refinements
and founder communication assets have [explicit founder acceptance](docs/institutional/decision-log.md#m06-acceptance);
source/participant permissions and external actions remain separate.
Contributor preparation, specialist advice, participant permission and maintainer
acceptance are distinct. Preserve source, translation, editorial and documented
AI attribution rather than assigning all integrated work to one person.

[CODEOWNERS](.github/CODEOWNERS) assigns repository-wide review ownership to
`@willgittens`. It documents responsibility and requests reviews; it does not
grant or restrict merge permissions. Potentially exploitable technical or
financial specification defects must follow the [Security Policy](SECURITY.md)
for private reporting rather than public Issues or Discussions.

Expert Review is an ongoing consultation. Unanswered questions and pending
specialist opinions do not by themselves block development or a release. The
maintainer may accept a bounded release scope while keeping those reviews
pending and recording any known limitations. Maintainer acceptance must not be
described as specialist sign-off or certification. See
[ongoing expert review](docs/tools/README.md#ongoing-expert-review).

Review findings enter subsequent changes through the compatibility policy below.
A demonstrated blocking defect must be addressed or excluded from the proposed
release scope; a pending consultation alone is not such a defect.

## Compatibility and coordinated review

An accepted normative correction must update its owning specification,
conformance vectors or traceability, applicable Agentic metadata, public
documentation, and any affected repository-maintenance tests in the same
change. When observable behavior changes, document the compatibility and
consumer migration impact. Consumer-owned implementation changes and execution
evidence belong in consumer repositories and are not a same-commit prerequisite
for this repository.

Use the [specification compatibility policy](spec/conventions.md#compatibility-policy)
to classify changes and preserve published identifiers, portable errors,
operation contracts, and serializations. Retired requirement identifiers remain
unavailable for reuse; consult Git history and the
[release notes](docs/releases/README.md) before assigning an identifier.

For a retirement, review the exact requirement diff, remove obsolete active
references and traceability rows, and recompute inventory totals. Preserve all
continuing obligations and keep original definitions in Git history. Record the
sunset and compatibility impact concisely under Unreleased in the existing
release notes, then include that note in the release entry when released.

Editorial changes follow SPEC-COMPATIBILITY-011. A changed observable result
needs specification-first review and coordinated artifact updates as described
above, even when discovered while adding a regression case.

For the stable Core contract, patch releases contain compatible clarifications,
tooling fixes, documentation corrections, and defects that do not redefine the
contract. Minor releases add backward-compatible behavior or independent
domains. Incompatible changes to existing requirements, errors, operations, or
serializations require a new major Core release. Manifest and vector syntax
versions remain separate from Core versions.

New financial behavior follows specification-first review, portable acceptance
cases, traceability, and Agentic metadata where applicable. Review positive,
negative, boundary, failure-atomicity, and mutation-sensitive cases alongside
local artifact verification. Ledger posting, Payments, Tax, Reconciliation, and
other deferred domains need an explicitly accepted scope before development;
they do not enter stable maintenance work implicitly.

## Licensing of Contributions

FinKore community source code is licensed under the Mozilla Public License 2.0 (`MPL-2.0`). By submitting a contribution to an MPL-2.0-covered portion of FinKore, you agree that the contribution is submitted under the licensing terms applicable to that portion of the repository, unless explicitly agreed otherwise in writing.

Do not remove or alter required license notices, third-party notices, or SPDX identifiers. If your contribution includes or derives from third-party material, disclose that provenance clearly in the pull request or issue.

This project does not currently require a Contributor License Agreement or copyright assignment. Future contributor-rights governance remains an open decision; see [Contributor Licensing](./docs/governance/contributor-licensing.md).

Nothing in this document is legal advice.

## Maintainer responsibilities

The remaining sections cover repository administration and stable publication.
They are maintained by the lead maintainer; contributors can submit a PR using
the workflow above without configuring upstream access or preparing a release.

### Manual GitHub configuration

The maintainer must configure these settings in GitHub; repository files do not
activate Rulesets or change access permissions:

1. Under Settings → Collaborators and any applicable organization access
   settings, verify that only `@willgittens` has administrative or merge
   authority. Review direct access, inherited roles, installed Apps, deploy
   keys, and automation that can write to `main`. Community participation does
   not require upstream write access.
2. Under Settings → Rules → Rulesets, create or activate a branch Ruleset
   targeting `main`. Require a Pull Request and the exact status check
   **Verify repository** from GitHub Actions after its first successful run.
   Block force pushes and branch deletion. Keep the approval count at zero
   and code-owner approval disabled so the sole maintainer can merge their own
   Pull Requests. Give this verification Ruleset no bypass actors.
3. If additional upstream writers are introduced, use a separate `main`
   Ruleset with **Restrict updates**, allowing only the lead maintainer's role
   to bypass it **for Pull Requests only**. Verify that the bypass role contains
   only `@willgittens`. Keep this restriction separate from the verification
   Ruleset so it does not bypass CI. Reassess access if that role gains members.
4. Under Settings → Actions → General, permit the workflow and its two official
   actions, retain a read-only workflow token, and keep write tokens and secrets
   unavailable to fork PR workflows. Review fork-workflow approval settings.
5. Under Settings → Advanced Security, confirm Private Vulnerability Reporting
   is enabled and the repository's Security → Advisories page offers **Report a
   vulnerability**. If unavailable, follow the fallback in the Security Policy
   before considering private reporting operational.
6. Once these files are on `main`, check that GitHub recognizes
   `.github/CODEOWNERS` without errors and shows `@willgittens` as owner for a
   specification file and the workflow. Review requests use the base branch's
   CODEOWNERS; authors do not receive requests to review their own PRs.

### Working plans and published guidance

Working plans are temporary development material. Preserve their reviewed state
in ordinary Git history before removing completed or superseded plans. Do not
copy them to an archive or release attachment. Only an active execution plan may
remain during development; remove it before stable publication once enduring
procedures are in existing contributor and tool guidance. Published artifacts
and verification must not require plans. Keep concise release summaries in
`docs/releases/README.md`; detailed development history remains in Git.

Stable publication also requires `npm run release:check` after normal local
verification. During preparation, use `npm run release:check -- /path/to/tree`
on a disposable proposed-release copy. After final status updates and removal
of the last working plan, repeat it on the actual final tree before tagging.
Passing development verification does not waive this gate or the separate
release dependency audit. See [publication checks](docs/tools/README.md#stable-publication-gate)
for status conventions, permitted historical metadata, and Learn review.
The publication checker has one explicitly selected Core target version;
review and update that target with its tests for each release rather than
accepting whichever version strings happen to agree across a tree.

### Project/editorial delivery and Core versions

A project/editorial delivery can change explanatory documentation, website readers
and maintenance behavior without changing financial semantics. Its identity is
separate from the normative Core release. For example, **FinKore 2.2.1 — Architectural
Positioning** identifies the editorial delivery while Core remains **2.1.0**,
conformance formats remain **0.1**, and the private maintenance package remains
**0.1.0**. Do not copy an editorial version into those independent declarations.
The Money rounding review pilot identifies its evaluated candidate by Git commit,
not by an invented Skill package version. AI Visibility protocol 1.0.0 and any
future accepted query cohort retain separate identities.

Use the existing release notes for the delivery summary, under Unreleased until
an actual publication event is authorized and recorded. Existing Git tags retain
their names and targets; this distinction creates no new tag automatically. A
separately authorized editorial tag or release must be described as such and must
not imply a new Core version. The stable-publication checker retains its explicit
Core target and ordinary source/permission/content gates for editorial deliveries.
The procedure below describes Core publication; artifact verification, dependency
review and final-tree hygiene also apply when preparing an editorial delivery.

### Stable release procedure

Obtain maintainer acceptance of the release scope and review its normative,
conformance, Agentic, and documentation changes before tagging. Ongoing Expert
Review does not require every consultation question to be answered first.
Preserve stable identifiers and CoreDoc evolution metadata, retain
explicit coverage limitations, and resolve any blocking specification gap.
Review the proposed tracked file list for credentials, generated reports, local
toolchains, copied development material, and obsolete implementation or package
instructions. Check the Learn index's rendered layout and keyboard navigation.

After removing temporary plans, run a clean locked dependency install,
`npm run verify`, the separate network-backed `npm run dependencies:audit`, and
`npm run release:check` on the actual final tree. Record the advisory-query date
and dependency scope with the concise release summary in
`docs/releases/README.md`. Failed gates block tagging; artifact checks do not
establish consumer implementation conformance.

Commit the reviewed release tree, then create an annotated `<Core version>`
tag on that commit (for example, `2.0.5`, following the published `2.0.4` tag).
Preserve all existing tag names and targets. Confirm the new tag targets the
verified commit and that the working tree is clean. Distribute only
tracked release content, excluding local checkout state. Remote tag publication
is a separate maintainer action; a local tag does not imply a remote release.
Core publication does not publish implementation packages or a runner.
