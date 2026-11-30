# Knowledge and content inventory

**Milestone 02 status:** Accepted by the maintainer on 2026-11-25;
[consolidated acceptance](../decision-log.md#consolidated-maintainer-acceptance).

This discovery layer connects FinKore's existing knowledge without becoming a
second financial specification or evidence catalog. It consumes the
[accepted institutional baseline](../README.md) at commit
`c6441e7cc34e0d6b1592b5d906e2c4e403a53260`. Milestone 01 has no pending strategic
decisions. Milestone 02 is accepted as a discovery/editorial layer; source
validation, inferred relationships and publication permissions remain separate.

## Find something useful

| Your question | Entry point |
| --- | --- |
| What exists, and how deeply was it examined? | [Baseline and coverage](baseline-and-coverage.md). |
| How are knowledge, evidence, authority and publication classified? | [Taxonomy and schema](taxonomy-and-schema.md). |
| How do I reach existing canonical records? | [Collection index](collection-index.md). |
| What is particularly worth exploring? | [Selected assets](assets.md); ten are explicitly marked as flagship selections. |
| How do sources connect or disagree? | [Knowledge map and unresolved relationships](knowledge-map.md). |
| What could become an article or discussion? | [Twelve editorial briefs](editorial-opportunities.md), with separate evidence and publication readiness. |
| Which route serves my audience? | [Audience journeys and visibility](audiences-and-visibility.md). |
| What can be attributed to the founder? | [Founder contribution evidence](founder-contributions.md). |
| What needs work, and which quantities can be counted? | [Gaps and metric candidates](gaps-and-metrics.md). |
| How do I query or update the system? | [Maintenance](maintenance.md), [inventory JSON](inventory.json), [schema](inventory.schema.json) and [derived snapshot](snapshot.json). |
| What was delivered and validated? | [Milestone 02 report](milestone-02-report.md). |

The 27 selected assets add contextual and editorial interpretation. They are not
all repository findings, a quality ranking of libraries or a count of validated
financial rules. Collection-level routes reach the remaining canonical records
without copying them into this inventory.

## Use from an agent or maintenance session

```bash
node docs/tools/knowledge-inventory.js --check
node docs/tools/knowledge-inventory.js --audience Auditors --find approval
node docs/tools/knowledge-inventory.js --find KI-ASSET-0002
```

Read the asset's source status, context, limits, attribution and publication
restrictions before using it. The CLI validates structural references and offers
filters; it makes no network requests and executes no financial behavior.
These commands are optional inventory maintenance, outside normative verification.

New institutional inventory IDs identify discovery annotations. Existing
`CE-*`, `REV-*`, `EVD-*`, `LGC-*`, `ER-*`, `CORE-*`, specification, vector and
canonical operation IDs retain their original authority and meaning.
