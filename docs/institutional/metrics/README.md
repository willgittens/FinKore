# Metrics and knowledge transparency

**Milestone 05: Accepted on 2026-11-25.** The founder explicitly accepted the
delivered milestone with “Aceito M05”; see the
[approval record](../decision-log.md#m05-acceptance). The
[acceptance of Milestones 01–04](../decision-log.md#consolidated-maintainer-acceptance)
remains effective. Source validation and publication restrictions retain their
separate meanings.

FinKore publishes measurements of its registered knowledge and contract artifacts.
They describe a bounded repository corpus. They do not measure financial
correctness, independent assurance, regulatory compliance, academic endorsement,
production adoption or industry-wide coverage. There is no combined quality score.

Start with the [generated definitions and public metric audit](metric-definitions.md)
for every current value, unit, source, counting rule, limitation, presentation
location and approval state. The [public JSON](../../../learn/data/metrics.json)
is the single derived value interface. Definitions live in the
[metric registry](metric-registry.json); original knowledge remains in its owning
collection. Generated values never amend that knowledge or the financial contract.

| Read next | Responsibility |
| --- | --- |
| [Architecture and sources](architecture-and-sources.md) | Authority, collection semantics, duplicate handling, discovery and discrepancies. |
| [Website and history](website-and-history.md) | Static consumption, availability, freshness, snapshots and comparison. |
| [Maintenance](maintenance.md) | Generation, validation, changes, snapshots and CI. |
| [Optional AI visibility method](ai-visibility/README.md) | Protocol 1.0.0 and worked rubric [accepted](../decision-log.md#ai-visibility-protocol-approval); exact cohort/access still pending. Versioned queries, private-record schema and local denominator checks; no frozen quantitative baseline or public metric selection. |
| [Milestone report](milestone-05-report.md) | Actual delivery, verification, review, decisions, handoff and requested checklist. |

## Current website visibility scope

For the current website candidate, the maintainer [accepted a private qualitative
diagnosis and waived the quantitative pre-delivery baseline](../decision-log.md#website-ai-baseline-waiver)
on 2026-12-06. Protocol 1.0.0 remains unchanged for any selected quantitative study;
batched answer sections do not become separate eligible observations. No consumer
visibility rates or public result summary are produced. The 64 corpus indicators
were outside the scope of the waiver. A future study needs prospective
conditions and actual records; it cannot retrospectively measure the waived
pre-change state or claim a matched improvement from this diagnosis.

## Scope of current research counts

Code Evidence reading statuses preserve the completed scope of the registered
editions. Observation and comparison counts describe the active records.
Academic Research counts cover retained publication identities and the material
indexed from the current review. Public selections have their own counts.
The [closed campaign](../../../experts/research/README.md#follow-an-open-research-question)
records its historical discoveries and reassessments separately. Use the
definition version and source scope before comparing snapshots.

## Questions about the numbers

1. **Where do the numbers come from?** From explicit public registrations,
   stable identities and structured statuses in Code Evidence, Research, Legacy
   and Reviews, plus CoreDoc, specification, manifest-listed conformance vectors
   and Agentic descriptors. The audit links to the exact sources. Neither GitHub
   popularity nor a web search contributes to these values.
2. **Are they manually edited?** Definitions and editorial selections receive
   maintainer review. The manifest, audit and bounded README sections are generated.
   Edit the source or definition, regenerate, and review the resulting diff.
3. **Can the same evidence be counted twice?** Different units remain separate:
   project, pinned edition, observation, comparison, publication identity, review
   version, interview and answer. Stable-ID uniqueness is checked. A linked
   comparison is not a second observation; no total combines the collections.
4. **What is a completed investigation?** A Code Evidence edition with the
   catalog's `complete` reading status, within its recorded reading scope.
   The registered editions form the denominator. This says nothing about a
   complete audit of a project, all its releases or all financial software.
5. **Is an observation an accepted rule?** No. Observations and research
   considerations retain source qualifications and readiness states. A normative
   binding is a curated relationship, not acceptance, agreement or independent
   validation. Only the specification-first workflow changes the Core.
6. **Do conformance and coverage mean tests passed?** Vector counts describe
   published cases. Requirement coverage describes traceability classifications.
   Neither executes an implementation. Current financial execution, implementation
   coverage and mutation results are unavailable or not executed, with `null`
   values. Historical execution summaries remain explicitly historical.
7. **How fresh are the values?** The manifest records content hashes of the
   inputs and calculation definitions. `npm run metrics:check` recalculates and
   compares bytes. A static website cannot certify freshness by looking at the
   date alone; a generation status of `complete` describes a successful build,
   not perpetual freshness or a financial execution pass.
8. **Can a number decrease?** Yes: correction, reclassification, removal,
   deduplication or changed scope may reduce a count. An expanded denominator
   may reduce a percentage while completed readings stay constant. History needs
   source and definition context before any progress narrative.
9. **How can someone reproduce the numbers?** Use the supported Node toolchain,
   locked dependencies and Python 3.10+ for the existing Research Catalog check;
   run the [maintenance commands](maintenance.md). The manifest records every
   consumed file hash. Representative counts were also reproduced separately
   from canonical records during this milestone, by the same working agent;
   that is not external validation.
10. **How are errors corrected?** Open a source-backed correction through the
    [contributor process](../../../CONTRIBUTING.md). Keep stable metric IDs;
    update definition versions for semantic changes. Regenerate current artifacts,
    explain the correction and retain immutable snapshots. Missing evidence stays
    unavailable; an unknown count must never be replaced with zero.
