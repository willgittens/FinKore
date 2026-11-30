# Taxonomy, granularity and inventory schema

## Knowledge taxonomy

Categories describe what can be learned, not where a directory lives. Multiple
categories are allowed when the asset actually carries both kinds of value.
Institutional area is a separate field: Core, Experts, Network or Cross-cutting.

| Category | Inclusion | Boundary / real examples |
| --- | --- | --- |
| Research | Existing publication discovery, reading, critical interpretation and negative findings. | REV-0001, REV-0011 and REV-0035; no original-paper reading claimed by this inventory. |
| Implementation | Observed software policy, context, limitations and comparisons at pinned editions. | CE-FINDING-0001/0082/0077; not a maintained implementation or a certificate. |
| Historical and professional | Attributable operational experience, modernization and intergenerational lessons. | Elaine Richardson and Otilia Borges interviews; recollection is not independently verified history. |
| Specialist | A named professional perspective and its bounded analytical comparison. | Vandeir Silva's operational report; no accountant, legal reviewer or formal auditor roster is invented. |
| Normative | Financial obligations actually established in CoreDoc or `/spec`. | Explicit rounding, guard dependency, redaction and evolution obligations; collection candidates are excluded. |
| Verification | Case design, applicability, comparison limits, failure observations and traceability knowledge. | Negative DOWN/FLOOR paired controls; not a count of executions or proof. |
| Engineering | Specification/consumer separation, architecture, policy boundaries and evidence methods. | Descriptor contracts, source freshness and separate publication selection. |
| Institutional | Accepted identity, governance, scope history, attributable coordination and participation stages. | INST-D001 acceptance and the historical removal of maintained execution surfaces. |

Subcategory/domain labels such as Money, Workflow, Audit, Approvals, Financial
Entities, Agentic, Modernization and Deferred financial domains are navigation
labels. A broader source subject does not add it to the Core. No Tax, interest,
ledger or idempotency requirement is created by classifying an asset.

## Layered granularity

1. Eleven collection routes explain responsibilities, formats and current
   inspection extent. They point to existing canonical catalogs.
2. Those catalogs retain record-level discovery: libraries/editions, family
   observations, current/older REV/EVD versions, interview mappings, review
   comparisons, requirements, vector IDs and descriptors. We do not copy all
   records into a second catalog.
3. Twenty-seven curated assets add concise context, audience value and editorial
   analysis. One asset can connect several records or identify a meaningful
   lesson inside a file. Only ten are flagship selections, chosen for distinct
   explanatory value, not to reach a target count.

The selected set includes negative and limited material deliberately. Its
classification counts describe those selected annotations, not the entire
knowledge base or the prevalence of financial defects.

## Independent classification dimensions

| Dimension | Allowed values | Interpretation |
| --- | --- | --- |
| Investigation | Identified; Partially investigated; Investigated; Not applicable. | Extent of this asset-level inventory investigation. All selected assets were contextually inspected; parent collections can remain partially reviewed. |
| Evidence | Pending evaluation; Supported within stated scope; Contradicted; Inconclusive; Not applicable. | Support for the bounded asset claim. Supported does not mean independent financial validation. Contradicted is used for the rejected conflict hypothesis in REV-0011, not an accusation that the entire paper is false. |
| Normative relationship | Normative; Supports a normative requirement; Questions a normative requirement; Related but non-normative; No established normative relationship. | Authority/relationship, not a confidence score. Different implementation policy does not by itself question or change the Core. |
| Publication | Publicly available; Internally documented; Public summary available; Publication candidate; Restricted; Unknown. | Availability of the underlying source as observed. All selected sources are public; reuse in a new channel still requires its own authorization. |
| Institutional maturity | Available; Under development; Under investigation; Planned; Aspirational; Deprecated or discontinued. | Uses [Milestone 01 definitions](../communication-governance.md#maturity-model). Source investigation, evidence strength and program operation remain distinct. |

Coverage-map values (Reviewed, Partially reviewed, Identified but not reviewed,
Inaccessible, Excluded with rationale) describe **investigation areas**, not
these asset-level dimensions. Do not substitute one vocabulary for the other.

### Source-specific mapping

| Existing source state | Inventory treatment | State retained unchanged |
| --- | --- | --- |
| Code edition `complete`, `partial`, `not_started` | Record as scoped-reading extent, never project-wide validation. Deeply examined local annotations may be Investigated even for a limited source. | Edition status, pin and original reading date. |
| Code `alternative_policy`, `potential_conflict`, `suspected_defect`, `not_critically_reviewed` | Related but non-normative unless an actual normative challenge is documented; Pending evaluation or Inconclusive as appropriate. | Exact qualification, finding, comparison and result context. |
| Research `metadata_only`, `abstract_only`, `partial_text`, `full_text_reviewed`, `inaccessible` | Report recorded reading extent separately from current inventory work; never infer full reading from a finding. | `best_reported_reading_extent`, attempt history, snapshot, version and `pending_validation`. |
| Research `evidence_ready` / `needs_more_evidence` / `not_recommended` | Source editorial readiness, not publication permission. REV-0011 remains a negative conflict assessment. | Current source status and earlier versions. |
| Curation `reviewed`, freshness `current` | Bounded comparison/currentness metadata, not independent validation. | Reviewed baseline, attributed curator, pending validation and explicit publication state. |
| Interview approved for publication | Source is available under its recorded approval and confidentiality limits. | Participant voice, author attribution, withheld material and rights. |
| Specialist `publication_status: not_recorded` with existing Learn selection | Distinguish source-reader availability from local comparison authorization. | No promotion to a new publication approval or specialist sign-off. |
| Conformance COVERED / PARTIAL / NOT DIRECTLY TESTABLE | Case-evidence boundary under current obligations, never implementation PASS/FAIL. | Applicable MUST/SHOULD/MAY meanings and consumer evidence responsibilities. |

## Machine-readable curation

[inventory.json](inventory.json) is the only editable inventory curation file.
[inventory.schema.json](inventory.schema.json) defines version `1.0.0`, separately
from FinKore Core and source formats. It uses the already installed Ajv validator;
no new dependency or transport is introduced.

The root contains baseline, collections, assets, relationships and editorial
briefs, plus the dated source-validation outcomes. Failed source synchronization
remains explicit and does not become a passing status through generation.
Every object rejects unknown properties. Required asset fields are:
stable `id`, title/description, collection, categories/subcategory/domain/area,
source references, external sources, version, all five classifications,
source-specific status, applicable context, limits, contradictory/related asset
IDs, audiences, accessibility, visibility, editorial potential, founder relation,
external attribution, publication restrictions, last inventory verification date
and flagship flag. Empty related/contradictory lists mean none asserted, not proof
that no other relation or disagreement exists.

Repository source references require `path`; optional `canonical_id`, `anchor`,
JSON `pointer` and `id_field` locate an existing record. JSON pointers follow
RFC 6901 escaping. When `id_field` is supplied the checker verifies that the
pointed record carries the exact canonical ID. External references are scoped
project URLs, manually inspected as qualified in coverage; the tool never
fetches them or implies access. Each asset must have a local or external source.

`source_version` inherits the immutable repository commit for local records.
Upstream code edition pins remain in the referenced canonical records, not
copied into a competing edition catalog. `last_verified` is the inventory review
date, not a renewed publication/source/financial validation date.

Relationships require endpoints, explicit type, one of four confidence classes,
rationale, limits and source references. Existing explicitly documented links
also require their source relationship ID. `normative_effect` is always `none`.
Editorial briefs require underlying asset IDs, audience/format/background,
interest/question, institutional/CoreDoc context, priority, separate evidence and
publication readiness, risks, next action, attribution/restrictions and twelve
qualitative criteria. Brief-ready means ready for editorial review, not published.

Derived fields live in [snapshot.json](snapshot.json): record counts, exact
counting units and selected-inventory distributions. The generated
[assets view](assets.md) and [editorial view](editorial-opportunities.md) render
curation without introducing separate editable explanations. All judgments in
inventory.json require human review; generation does not renew them.
