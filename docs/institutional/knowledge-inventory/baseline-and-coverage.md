# Baseline and investigation coverage

## Reproducible baseline

| Field | Value |
| --- | --- |
| Branch | `feature/finkore-reposition`. |
| Commit | `c6441e7cc34e0d6b1592b5d906e2c4e403a53260`. |
| Investigation date | 2026-11-25, Europe/Berlin. |
| Initial working tree | Clean. No pre-existing local modifications were overwritten. |
| Core / format / maintenance package | Core 2.0.5; conformance manifest and vector formats `0.1`; private maintenance package `0.1.0`. These are separate units. |
| Institutional baseline | Milestone 01 accepted 2026-11-25 and versioned in this commit; [approval record](../decision-log.md#approval-record). |
| Pending institutional decisions | None inherited from Milestone 01. New editorial candidates and inferred links remain reviewable annotations. |
| Scope | Existing repository knowledge, structured scans of canonical collections, selected deep reading, available local history and limited public GitHub inspection. No new academic/upstream research or financial execution. |

Use `git show <commit>:<path>` or a disposable checkout of the commit for the
original sources. The inventory tool compares its declared source scopes with
the baseline and refuses silent rebasing. Source versions and recorded review
dates are preserved. The external GitHub portion is separately qualified below;
it is not reproducible as an immutable Git snapshot.

## Coverage vocabulary and method

**Reviewed** means the stated content and limitations were examined, not that
financial truth was independently validated. **Partially reviewed** identifies
a structured sweep plus selected substantive reading. **Identified but not
reviewed** is used when a location is known without its body being inspected.
**Inaccessible** records a failed access. **Excluded with rationale** makes an
intentional boundary explicit. Enumeration alone is never Reviewed.

The baseline contains 382 tracked files: 110 in Experts, 87 in Learn, 54 in
Conformance, 49 in docs, 47 in spec, nine in agentic, eight in `.agents`, four
in `.github` and 14 at root. This is a file-location denominator, not a count
of knowledge assets or proof that every file was deeply read. No percentage of
human content coverage is asserted.

An optional source check found inherited generated-metadata staleness: Research
and Legacy local indexes store `resolved.contract.repository_revision` as
`55dd866ff52bae25f126fd08ad83e197803e6fe0`, while current read-only derivation
returns `b36794da5893e4170186adc416003e104f684170`. Full local JSON comparisons
found that single field difference in each index, without changes to their
curation or binding contents. Consequently shared Experts `--check` fails;
the saved index's `current` label is recorded metadata, not a passing fresh
synchronization result. Source scopes are unchanged from the investigation
commit, so this predates the inventory edits. No index was rebuilt or approved.

Structured processing parsed all 115 library entries/editions, 43 rule-family
files, 403 code observations, 876 publication and reading-history entries,
39 current origin findings, 114 stored review versions, 38 current research
considerations, all local mapping records, 431 shared navigation records, all
447 specification identifiers and all 1,874 manifest-listed vectors. It read
record bodies to inspect structure, status and references; this is distinct
from manual semantic assessment of every body or original external source.

Deep-reading selection favored concrete behavior differences, negative findings,
source limitations, cross-discipline value, existing examples and independent
historical value. It deliberately includes a rejected hypothesis, an unreviewed
candidate, a helper-only suspected defect and a PARTIAL coverage boundary.
Seven Code Evidence observations were read substantively: CE-FINDING-0001,
0038, 0052, 0077, 0082, 0085 and 0402. Six current research considerations were
read substantively: REV-0001, 0011, 0025, 0031, 0035 and 0039, including their
source/interpretation limits. The curated asset set is a different unit: it
contains 27 discovery annotations and can group several sources or lessons.

## Repository coverage map

| Area / canonical sources | Formats and existing discovery | Status / reviewed extent | Remaining limitation |
| --- | --- | --- | --- |
| [Institutional foundation](../README.md) | Markdown; accepted index, claim/decision registers and report. | Reviewed: identity, mission/vision, architecture, audiences, terminology, claims, evidence, approval and handoff. | Approval does not promote source validation or authorize public migration. |
| [Code Evidence](../../../experts/code-evidence/README.md) | JSON library editions, family observations, comparison curation and generated Markdown. | Partially reviewed: full structured sweep and seven named deep readings. | Other observations not newly assessed in depth; no upstream code re-read or native evaluation. |
| [Research](../../../experts/research/README.md) | Catalog/state, compressed immutable snapshots, JSON views and critical Markdown. | Partially reviewed: all structured entries; six named deep considerations and selected EVD context. | Original papers not reopened; 119 works reported inaccessible by prior sessions, not attempted again here. |
| [Legacy](../../../experts/legacy/README.md) | Two public Markdown interviews, local curation and generated navigation. | Reviewed: both interview texts, attribution, consent limits and ten mapping claims. | Recollections and opinions are not independently verified history; confidential omissions excluded. |
| [Specialist Reviews](../../../experts/reviews/README.md) | ER-0001 report with 22 numbered answers, local comparisons and Learn reader. | Partially reviewed: profile, analytical sections, nine curated comparisons and selected answers 10, 13–16, 18 and 20–22. | Not every answer newly deeply assessed; no formal audit, translation-fidelity certification or new publication permission. |
| [CoreDoc](../../coreDoc/core-doc.md) | Markdown with five principles and 19 rule IDs. | Reviewed: foundation-level obligations, rationale and boundaries. | No new expert approval or normative change. |
| [Specifications](../../../spec/README.md) | 47 Markdown documents, 447 requirement IDs, conventions/glossary and domain indexes. | Partially reviewed: complete identifier/structure sweep; selected Money, Workflow, Audit, Approval and Entity owning texts. | Not a fresh adversarial audit of every obligation. |
| [Conformance](../../../conformance/README.md) | Sole manifest entry point, schemas, 47 vector files, traceability and consumer guidance. | Partially reviewed: all vector metadata parsed; existing rounding/allocation/negative-mode and failure-observation examples inspected. | Publishing or parsing cases does not execute them. |
| [Agentic](../../../agentic/README.md) | Nine Markdown documents; 20 canonical descriptor headings and registry. | Partially reviewed: all descriptor identities/purposes, contract/safety/effect boundaries and selected examples; no exhaustive descriptor audit. | Illustrative descriptors do not demonstrate a running agent workflow. |
| [Experts navigation](../../../experts/README.md) | Shared generated JSON/Markdown; source-specific curation remains canonical. | Reviewed: shared comparison model and all record status/reference structure. | The 431 records, 278 bindings and 73 target rules have different units. |
| [Maintenance guidance](../../tools/README.md) and tools | Node/Python artifact-maintenance code and tests. | Partially reviewed: documented commands, generation boundaries, link/Agentic count logic and metadata safeguards. | Tool implementation coverage is not financial correctness. |
| [Current README](../../../README.md), [brand](../../../BRANDING.md), [designer brief](../../../FOR_DESIGNERS.md), [Learn](../../../learn/index.html) | Markdown, HTML, JSON selected evidence and generated readers. | Partially reviewed: main introduction, Network, founder, collection readers, reader registry and publication-selection mechanism. | Not every generated HTML page re-read; no rendered/mobile usability study or production-site audit. |
| [Governance](../../../CONTRIBUTING.md), [licensing](../../../LICENSING.md), [ADR](../../decisions/ADR-0001-mpl-2-license.md) | Policies, CODEOWNERS, license history and accepted licensing decision. | Reviewed for authority, contribution, source rights and historical/current distinction. | No legal opinion or remote-permission audit; contributor-rights decisions remain open. |
| [Release history](../../releases/README.md), local Git | Markdown, commits, tags and attributed diffs. | Partially reviewed: scope removal, stable contract and evidence/institutional turning points. | Historical implementations not rebuilt; local merge history is not PR discussion content. |
| Network and community | Network source, contribution routes and selected public discussions. | Partially reviewed: public invitations/stages plus remote scope below. | No event, grants, partnership, community-size or production-adoption claim inferred. |

## Remote GitHub coverage

Public pages were inspected through the web tool because the GitHub CLI was
unavailable. Tool results were cached crawls with loading errors on some pages;
they are not an authenticated, complete or live API export. No messages, Issues,
comments or discussions were created or changed.

| Resource | Status and use | Limit |
| --- | --- | --- |
| [Issue index](https://github.com/willgittens/FinKore/issues) | Partially reviewed: visible topic listings identify guard-dependency, precision and other open-topic routes. | Bodies/comments not inferred from titles; no current issue-count claim. |
| [Issues 15](https://github.com/willgittens/FinKore/issues/15) and [16](https://github.com/willgittens/FinKore/issues/16) | Inaccessible: individual-page fetches failed. | Only index-level titles identified; no review or decision extracted from their bodies. |
| [Discussion index](https://github.com/willgittens/FinKore/discussions) | Partially reviewed: public expert-invitation topics and routes visible. | Loading errors and pagination prevent exhaustive community coverage. |
| [Discussion 29](https://github.com/willgittens/FinKore/discussions/29) | Reviewed within the cached body/comments returned: attributed idempotency discussion, not an accepted Core extension. | Remote context is not immutable or a new implementation evaluation; see KI-ASSET-0027. |
| [Discussion 42](https://github.com/willgittens/FinKore/discussions/42) | Reviewed as a published Legacy participation invitation. | An invitation is not a completed interview or specialist endorsement. |
| [Discussion 32](https://github.com/willgittens/FinKore/discussions/32), [PR listing](https://github.com/willgittens/FinKore/pulls), [PR 48](https://github.com/willgittens/FinKore/pull/48) | Inaccessible: fetches failed. | Local commits establish merge/integration history only, not remote review conversations. |
| [Releases page](https://github.com/willgittens/FinKore/releases) | Partially reviewed: cached page shell did not supply a reliable complete release inventory. | Use local tags and release notes for this baseline; do not infer an absence of releases. |
| Public project publications outside these pages | Identified but not reviewed beyond existing repository references. | No new external research, social-account access or live website audit authorized here. |

## Exclusions

Private messages, withheld interview accounts, unpublished personal material,
credentials, local `.aws`/environment state and other secrets are excluded with
rationale: unnecessary for this public knowledge inventory and not publication
inputs. Original upstream implementation bodies and papers are excluded from
new investigation; existing pinned/attributed source records are the inputs.
Dependencies, fonts/images and generated CSS are excluded as intellectual-asset
units; their publication/licensing role is acknowledged. Local `.agents` skills
are contributor tooling, not additional financial requirements. Current maintained
financial implementations are absent, not inaccessible or implicitly complete.
