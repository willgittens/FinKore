# Milestone 05 — Metrics & Knowledge Transparency

**Status: Accepted on 2026-11-25.** The founder explicitly approved the delivered
M05 with “Aceito M05”; the
[approval record](../decision-log.md#m05-acceptance) preserves its scope.
This requested report and checklist
are a bounded exception to ordinary guidance against retaining closure reports;
they are not a release summary, financial assurance report or publication gate.

## Executive assessment

FinKore already had source-specific catalogs, traceability tools, a dated M02
inventory and Learn generators. Public counts were scattered across prose and
heterogeneous source units. M05 adds one registry of 65 definitions, 64 eligible
public indicators, deterministic collection and validation, a public manifest,
a generated per-metric audit, three bounded README sections and explicit history.
One experimental GitHub indicator is excluded; no external API is queried.

The implementation reuses existing canonical identities and source validators.
It does not centralize original knowledge or create an implementation, financial
runner, score, certification claim or current financial execution result.
The two published ratios use explicit registered denominators. Unknown execution,
participation and consultation statistics remain null. Historical evidence remains
historical. A static website interface is ready for M07 without a redesign here.

The baseline checkout was `1d5c79d886e2eea3e469d9acc11574e783780fe7`, with 29
pre-existing approved edits preserved. The manifest's complete input hashes,
rather than that HEAD alone, identify measured working-tree contents. This report's
numeric tables are dated M05 measurements; live values belong to the generated
manifest and audit. Founder acceptance of M01–04 and methodology 0.1.0 remain intact.

## Implemented architecture

```mermaid
flowchart TD
  Sources[Canonical public collection records and contract artifacts] --> Validators[Existing source validators and schema checks]
  Registry[Metric registry: definitions, units and publication policy] --> Collector[Metadata adapters and deterministic calculations]
  Validators --> Collector
  Collector --> Manifest[Public JSON with values, availability and content provenance]
  Manifest --> Audit[Generated definitions and per-metric public audit]
  Manifest --> Readmes[Three bounded README metric sections]
  Readmes --> Readers[Existing Learn document reader generator]
  Manifest --> Site[Static data interface for future website]
  Manifest --> Snapshot[Explicit immutable snapshot and history index]
  Snapshot --> Comparison[Definition-aware comparison]
  CI[Separate read-only metrics CI job] --> Check[Metadata tests and non-writing freshness check]
  Check --> Collector
```

See [architecture and sources](architecture-and-sources.md) for the authority map,
actual adapter sources, deduplication, source failure policy and discrepancy
register. The [maintenance guide](maintenance.md) owns commands and change rules;
[website and history](website-and-history.md) owns availability, provenance,
comparison and consumption semantics. Original evidence, canonical IDs, source
classifications, financial expectations and licensing remain unchanged.

No cross-collection knowledge total is calculated. Helper function references do
not become observations; edition identities do not become projects; selected
interpretations do not become additional independent comparisons; Research
historical versions do not become current considerations. Registered interviewee
names do not prove unique independent experts. A public report does not establish
a completed consultation or discipline distribution.

## Dated generated inventory

Every row below was read from the generated M05 manifest, grouped by its source
collection. All have public publication policy and validated calculation lifecycle;
institutional definitions and the delivered prominence selections were accepted
with M05 on 2026-11-25.
Exact per-row canonical source locators, inclusion/exclusion, scope, calculation,
limits, verification and presentation locations are in the linked
[generated public audit](metric-definitions.md). Public inclusion of an unavailable
row communicates a limitation, not a measured count.

### Agentic Contract

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [agentic.canonical_operations](metric-definitions.md#agentic-canonical-operations) | 20 | `canonical_operation` |
| [agentic.error_references](metric-definitions.md#agentic-error-references) | 24 | `referenced_error_code` |

### Code Evidence

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [code.bound_findings](metric-definitions.md#code-bound-findings) | 103 | `code_observation` |
| [code.comparison_disposition](metric-definitions.md#code-comparison-disposition) | mapped: 103; not_mapped: 253 | `curated_comparison` |
| [code.comparisons](metric-definitions.md#code-comparisons) | 356 | `curated_comparison` |
| [code.editions](metric-definitions.md#code-editions) | 115 | `software_edition` |
| [code.execution_summaries](metric-definitions.md#code-execution-summaries) | 117 — historical | `historical_result_summary` |
| [code.family_scope](metric-definitions.md#code-family-scope) | candidate_rule: 34; existing_core_subject: 9 | `rule_family` |
| [code.observations](metric-definitions.md#code-observations) | 403 | `code_observation` |
| [code.projects](metric-definitions.md#code-projects) | 115 | `software_project` |
| [code.qualifications](metric-definitions.md#code-qualifications) | alternative_policy: 113; candidate: 69; not_critically_reviewed: 47; open_question: 24; partial_support: 32; potential_conflict: 26; support: 2; suspected_defect: 90 | `code_observation` |
| [code.reading_status](metric-definitions.md#code-reading-status) | complete: 38; not_started: 60; partial: 17 | `software_edition` |
| [code.readings_complete](metric-definitions.md#code-readings-complete) | 38 | `software_edition` |
| [code.readings_partial](metric-definitions.md#code-readings-partial) | 17 | `software_edition` |
| [code.readings_pending](metric-definitions.md#code-readings-pending) | 60 | `software_edition` |
| [code.rule_families](metric-definitions.md#code-rule-families) | 43 | `rule_family` |
| [code.scoped_reading_ratio](metric-definitions.md#code-scoped-reading-ratio) | 38 / 115 (33.04%) | `percent_of_registered_editions` |
| [code.selected_comparisons](metric-definitions.md#code-selected-comparisons) | 18 | `selected_interpretation` |

### Conformance artifacts

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [conformance.coverage_ratio](metric-definitions.md#conformance-coverage-ratio) | 363 / 447 (81.21%) | `percent_of_specification_requirements` |
| [conformance.local_labels](metric-definitions.md#conformance-local-labels) | 15 | `conformance_local_label` |
| [conformance.manifest_operation_labels](metric-definitions.md#conformance-manifest-operation-labels) | 35 | `operation_label` |
| [conformance.requirement_coverage](metric-definitions.md#conformance-requirement-coverage) | BLOCKING SPEC GAP: 0; COVERED: 363; DEFERRED: 0; NOT DIRECTLY TESTABLE: 79; PARTIAL: 5; UNCOVERED: 0 | `specification_requirement` |
| [conformance.suites](metric-definitions.md#conformance-suites) | 6 | `conformance_suite` |
| [conformance.vector_files](metric-definitions.md#conformance-vector-files) | 47 | `vector_file` |
| [conformance.vectors](metric-definitions.md#conformance-vectors) | 1874 | `conformance_vector` |

### CoreDoc

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [core.foundation_rules](metric-definitions.md#core-foundation-rules) | 19 | `foundation_rule` |
| [core.principles](metric-definitions.md#core-principles) | 5 | `foundation_principle` |

### Financial execution evidence

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [execution.branch_coverage](metric-definitions.md#execution-branch-coverage) | null — unavailable | `coverage_percent` |
| [execution.current_financial_cases](metric-definitions.md#execution-current-financial-cases) | null — not_executed | `executed_case` |
| [execution.function_coverage](metric-definitions.md#execution-function-coverage) | null — unavailable | `coverage_percent` |
| [execution.line_coverage](metric-definitions.md#execution-line-coverage) | null — unavailable | `coverage_percent` |
| [execution.mutation_score](metric-definitions.md#execution-mutation-score) | null — not_executed | `mutation_percent` |
| [execution.statement_coverage](metric-definitions.md#execution-statement-coverage) | null — unavailable | `coverage_percent` |

### Maintained implementation scope

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [implementations.maintained](metric-definitions.md#implementations-maintained) | 0 | `maintained_implementation` |

### Institutional participation

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [institutional.active_initiatives](metric-definitions.md#institutional-active-initiatives) | null — unavailable | `active_initiative` |
| [institutional.external_contributors](metric-definitions.md#institutional-external-contributors) | null — unavailable | `external_contributor` |
| [institutional.independent_validations](metric-definitions.md#institutional-independent-validations) | null — unavailable | `independent_validation` |

### Legacy Archive

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [legacy.interviewee_names](metric-definitions.md#legacy-interviewee-names) | 2 | `registered_interviewee_name` |
| [legacy.interviews](metric-definitions.md#legacy-interviews) | 2 | `public_interview` |
| [legacy.lessons](metric-definitions.md#legacy-lessons) | 10 | `legacy_comparison` |

### Academic Research

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [research.abstract_reviewed](metric-definitions.md#research-abstract-reviewed) | 462 | `publication_identity` |
| [research.considerations_bound](metric-definitions.md#research-considerations-bound) | 23 | `research_consideration` |
| [research.current_considerations](metric-definitions.md#research-current-considerations) | 38 | `research_consideration` |
| [research.full_text](metric-definitions.md#research-full-text) | 1 | `publication_identity` |
| [research.inaccessible](metric-definitions.md#research-inaccessible) | 119 | `publication_identity` |
| [research.metadata_only](metric-definitions.md#research-metadata-only) | 168 | `publication_identity` |
| [research.open_questions](metric-definitions.md#research-open-questions) | null — unavailable | `research_question` |
| [research.origin_findings](metric-definitions.md#research-origin-findings) | 39 | `origin_finding` |
| [research.partial_text](metric-definitions.md#research-partial-text) | 126 | `publication_identity` |
| [research.publications](metric-definitions.md#research-publications) | 876 | `publication_identity` |
| [research.readiness](metric-definitions.md#research-readiness) | evidence_ready: 23; needs_more_evidence: 14; not_recommended: 1 | `research_consideration` |
| [research.reading_extent](metric-definitions.md#research-reading-extent) | abstract_only: 462; full_text_reviewed: 1; inaccessible: 119; metadata_only: 168; partial_text: 126; unknown: 0 | `publication_identity` |
| [research.source_text_seen](metric-definitions.md#research-source-text-seen) | 589 | `publication_identity` |
| [research.stored_review_versions](metric-definitions.md#research-stored-review-versions) | 114 | `review_version` |

### Expert Review

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [reviews.comparisons](metric-definitions.md#reviews-comparisons) | 9 | `specialist_comparison` |
| [reviews.completed_consultations](metric-definitions.md#reviews-completed-consultations) | null — unavailable | `consultation_engagement` |
| [reviews.discipline_distribution](metric-definitions.md#reviews-discipline-distribution) | null — unavailable | `professional_discipline` |
| [reviews.numbered_answers](metric-definitions.md#reviews-numbered-answers) | 22 | `numbered_answer` |
| [reviews.public_reports](metric-definitions.md#reviews-public-reports) | 1 | `public_report` |
| [reviews.registered_reports](metric-definitions.md#reviews-registered-reports) | 1 | `registered_report` |

### Specification

| Indicator | Value / availability | Counting unit |
| --- | --- | --- |
| [spec.artifacts](metric-definitions.md#spec-artifacts) | 47 | `specification_artifact` |
| [spec.domains](metric-definitions.md#spec-domains) | 5 | `financial_domain` |
| [spec.portable_errors](metric-definitions.md#spec-portable-errors) | 32 | `portable_error_code` |
| [spec.requirements](metric-definitions.md#spec-requirements) | 447 | `specification_requirement` |

## Interpretation and integrity findings

The six accepted root displays are scoped completed Code readings as a ratio,
Code observations, current Research considerations, approved public interviews,
specification requirement IDs and manifest-listed vectors. They span different
units and cannot be added. Detailed counts remain in the collection READMEs,
manifest and audit. Four carry the primary `public_headline` flag; the root
profile also includes the scoped-reading ratio and specification count as
detailed context. Both selections are explicit in the registry. No
restricted/internal numeric manifest was needed. The
experimental popularity definition remains registry-only.

The key distinctions discovered were 32 specification error codes versus 24 unique
Agentic error references; 114 stored review versions versus 38 current Research
considerations; 356 Code comparisons plus 18 selected interpretations versus 374
shared navigation entries; and six conformance suites versus five financial
domains. Only the ambiguous Agentic CLI label was corrected; these set differences
are not evidence that historical counts were wrong. Code reading completion is
38/115 (33.04%) within registered scope. Requirement traceability is 363/447
COVERED (81.21%), with five PARTIAL and 79 NOT DIRECTLY TESTABLE; no financial
execution percentage follows from those classifications.

There are 117 retained historical Code execution summaries. They are not summed
into current pass/case totals. Current financial case execution and mutation are
not executed; implementation statement/branch/function/line coverage is unavailable.
Zero maintained implementations is meaningful only for this checked specification-
only repository. External implementations, independent financial validations,
active initiatives, external contributors, completed consultation engagements and
professional discipline distributions have no reliable counting registry.

The optional shared Experts check has an inherited Research/Legacy contract-
revision freshness mismatch, and the optional M02 inventory check still detects
changed historical public-prose inputs after M04. Neither was rebuilt to make a
metrics milestone appear fresh. Current adapters use validated source records and
local curation, not stale shared resolved totals. See the discrepancy register for
exact scope. No historical measurement was fabricated or reconstructed.

## Adversarial public interpretation assessment

This is a seven-perspective assessment performed by the working agent, not seven
external reviewers, academic endorsement or independent financial validation.

| Perspective | Challenge and resulting boundary |
| --- | --- |
| Senior software engineer | Would a vector count imply an executable package or runner? Labels say published cases and no financial execution; repository architecture is checked. |
| Auditor | Would traceability or a passed metadata check imply an audit? Denominators, fingerprints, scopes and null execution fields stay explicit; no audit/compliance conclusion. |
| Academic researcher | Would catalog size or “text seen” imply full-text review or endorsement? Canonical works, reading extents, current considerations and historical versions remain separate. |
| CTO | Would completion imply production adoption or market coverage? Registered edition scope and unknown external implementation/adoption counts prevent that inference. |
| Non-technical visitor | Would a large aggregate number represent “validated knowledge”? Six separate labeled units link to definitions; there is no knowledge total or quality score. |
| Potential contributor | Could more registered projects make progress appear lost? Both numerator and denominator are exposed; history explains denominator expansion and corrections. |
| Skeptical external reviewer | Could an interview/report imply an independent specialist engagement? Public interview/report counts stay bounded; consultations, disciplines and independence are unavailable. |

Threats exercised include duplicate project/edition/observation/mapping identities,
multiple helper references, historical Research versions, matching titles with
distinct identities, invalid classifications, incompatible denominators, source
failure, unavailable-to-zero substitution, unregistered private drafts, unapproved
registered interviews, unknown normative bindings, source path escape, malformed
README boundaries, changed historical snapshots and unsupported publication.

## Verification record

- Toolchain: Node 24.15.0, npm 11.12.1 and existing Python 3.10. Locked dependency
  installation `npm ci --no-audit` succeeded; the first restricted-network attempt
  failed DNS, then the authorized retry succeeded. No dependency versions changed.
- `npm run metrics:test`: **24 passed, zero failed**, including synthetic and
  disposable full-corpus fixtures, CLI failure behavior, integrity, source freshness,
  immutability, privacy, ratio and CI path tests. Final test duration approximately
  91 seconds. These are metadata tests, not financial execution.
- Independent reproduction: a separate Python script used direct canonical file
  reads, stable-ID sets, header/answer inventories, traceability rows and decimal
  percentage formatting; it imported no repository generator. **46 indicators
  agreed**, including each available major collection, contract inventory,
  denominators, distributions and unavailable execution/participation entries.
  Initial reproduction parsing missed ASCII requirement separators and nested
  operation segments; inspection corrected that separate script and all counts
  agreed. No generator count was changed to fit an expected prior statistic.
  This was performed by the same agent and is not outside assurance.
- Determinism/freshness: build twice and byte-compare all registered outputs;
  check runs without writing. Two complete builds took 3.91 and 4.20 seconds;
  the check took 3.96 seconds, under local verification load. All seven registered
  output/history files remained byte-identical. The baseline includes 210 input
  files. Tests deliberately damage output/source metadata,
  preserve damaged bytes in check mode and require actionable failure. Generated
  manifest, registry and snapshots pass their schemas.
- Explicit baseline snapshot and self-comparison validate history mechanics.
  No second historical observation, trend or reconstruction is claimed.
- `node docs/tools/build-learn-pages.js` synchronizes the affected reader while
  preserving existing CSS cache metadata. Local document previews are approximations
  of Markdown rendering, not observed GitHub rendering.
- `npm run verify` and the final `metrics:check`: results recorded after final
  validation: **passed**, including all **130 maintenance tests**, conformance,
  traceability, Agentic consistency, architecture, documentation links, readers,
  licensing and whitespace. Final `metrics:check` **passed** for all 64 indicators.
  Core verification stays independent of metrics source catalogs.
- CI: the actual added bash scope detector is exercised in disposable Git fixtures
  for unrelated paths, relevant PR paths, missing base and manual dispatch.
  YAML syntax was parsed locally with PyYAML, and read-only permissions, triggers
  and original Core command were checked. Remote workflow
  execution, remote metadata changes and deployment have not been observed or
  performed. Learn deployment workflow bytes remain unchanged.
- No fresh network-backed dependency advisory audit was requested or run; the
  install's `--no-audit` and passing local checks provide no such claim. Stable
  release checks are not applicable: this milestone creates no release or tag.

## Deliverables and change scope

| Created artifact | Responsibility |
| --- | --- |
| [metrics.js](../../tools/metrics.js) | Metadata collection, source checks, definition validation, deterministic generation, bounded replacement, history and CLI. |
| [metric-registry.json](metric-registry.json) | 65 explicit definitions; 64 public, one experimental/excluded; sources, units, lifecycle and selections. |
| [metric-registry.schema.json](metric-registry.schema.json) | Strict definition and source shape. |
| [public-metrics.schema.json](public-metrics.schema.json) | Static public value and provenance contract. |
| [snapshot.schema.json](snapshot.schema.json) | Historical measurement shape. |
| [metrics.test.js](test/metrics.test.js) | 24 metadata tests with inline synthetic fixtures and disposable canonical-corpus copies; no new canonical fixture corpus. |
| [Public metrics](../../../learn/data/metrics.json) | Generated values, display metadata, definitions and source baseline. |
| [History index](../../../learn/data/metrics-history/index.json) and [initial snapshot](../../../learn/data/metrics-history/m05-2026-11-25.json) | Static history discovery and one immutable contemporaneous baseline. |
| [Generated audit](metric-definitions.md) | Every public metric's value, source, rules, limits, status and presentation. |
| [Transparency index](README.md) | Public explanation, FAQs and document navigation. |
| [Architecture and sources](architecture-and-sources.md) | Authority map, discovery, provenance and discrepancies. |
| [Website and history](website-and-history.md) | Static consumption and historical semantics. |
| [Maintenance](maintenance.md) | Commands, metric/source changes, automation and CI. |
| This report | Dated inventory, Mermaid diagram, checks, decisions, handoff and requested checklist. |

M05 modifies the root, Code Evidence and Research READMEs only for metric blocks;
`learn/about.html` is regenerated from the root source. `package.json` receives
five commands without lockfile/dependency changes. The Verify workflow gains one
independent job; original verification and Learn deployment stay intact. Root
`AGENTS.md`, the institutional index and tools README receive navigation, current
public-surface status and maintenance guidance. The Agentic CLI label is corrected. The existing Learn
publication test fixture copies the newly linked `learn/data` assets, and the
documentation link fixture includes the referenced `package.json`; both preserve
complete source trees for link checks. There is no validator weakening.
Other already modified files are preserved M01–04 changes, not new M05 deliverables.

Final comparison against the saved starting tree found exactly 12 tracked paths
changed by M05. The other 25 pre-existing modified files remained byte-identical;
accepted content was preserved in the four shared paths. All evidence/financial
source files, original reports/interviews, licensing, dependency lockfile and Learn
deployment workflow were unchanged.

No CoreDoc metadata, specification requirement, conformance expectation, portable
error or operation ID changed. No new conformance cases, financial traceability or
Agentic effects/safety changes were required. Metadata tests and one publication
fixture update were required. Current-facing affected documentation is synchronized;
the earlier dated inventories intentionally retain their historical scope.

## Founder decisions and remaining limitations

M05-D001: **Accepted** — the delivered counting definitions, availability
semantics and public disclosure boundaries. M05-D002: **Accepted** — the six root
displays, four primary headline flags and detailed public selection. M05-D003:
**Accepted as delivered** — explicit immutable snapshots on maintainer request,
with no automatic schedule or reconstructed history. Acceptance does not invent
a calendar cadence; a future recurring schedule or concrete reconstruction needs
a separate decision and its documented source checks. No further approval is
needed for the delivered M05 scope.

The existing baseline snapshot remains immutable. Acceptance updates current
approval metadata and source fingerprints, while counting semantics, definition
versions and measured values remain unchanged. It does not turn pending source
assessments into accepted financial evidence. The acceptance update was followed
by regeneration, non-writing metrics checks and repository verification.

No private participation registry, external implementation census, current
financial execution receipt or professional discipline taxonomy was invented.
Further precision requires those actual source records, publication authorization
where relevant, and reviewed adapters. Source-specific stale navigation findings
remain visible. The static interface cannot prove upstream freshness after
publication. Local verification is not a remote CI run or outside review.

## Handoff

- **M06 — Founder, Authority & Governance:** consume bounded project/governance
  indicators, the audit and source limits. Do not attribute collective research or
  specialist work exclusively to the founder; do not infer contribution totals
  from missing registries.
- **M07 — Website Architecture & Redesign:** consume the public JSON/schema,
  collection/category groups, display and approval metadata, headline selection,
  history index and availability rules. Do not recalculate from raw catalogs or
  replace nulls with zero. Include the static assets in the existing Learn tree.
- **M08 — Publications & Knowledge Distribution:** take dated values from the
  manifest and carry scope, source reading extent, approval and interpretation
  limits. Explain corrections and denominator changes before a progress claim.
- **M09 — Relaunch & External Validation:** use provenance, reproduction scope,
  checks, the initial snapshot and outstanding limitations. Re-run generation and
  checks before publication; obtain and record actual outside evidence separately.

## Requested master checklist

The exact master-task wording is retained below. Checked tasks represent delivered
work or an explicit supported/unavailable decision as documented above, not founder
acceptance, new source maturity or financial assurance.

### Baseline and discovery

- [x] Read repository instructions.
- [x] Consume Milestone 01 deliverables.
- [x] Consume Milestone 02 deliverables.
- [x] Consume Milestone 03 deliverables.
- [x] Consume Milestone 04 deliverables.
- [x] Identify accepted and pending decisions.
- [x] Establish repository baseline.
- [x] Discover existing metric sources.
- [x] Discover existing calculation mechanisms.
- [x] Discover existing generation scripts.
- [x] Discover existing CI integration.
- [x] Identify current public metrics.
- [x] Create discrepancy register.

### Metric definitions

- [x] Define metrics taxonomy.
- [x] Establish canonical metric registry.
- [x] Define stable identifiers.
- [x] Define counting units.
- [x] Define inclusion criteria.
- [x] Define exclusion criteria.
- [x] Define deduplication mechanisms.
- [x] Define publication eligibility.
- [x] Define availability statuses.
- [x] Define interpretation limitations.
- [x] Define metric versioning.

### Collection metrics

- [x] Implement Code Evidence metrics.
- [x] Implement Academic Research metrics.
- [x] Implement Legacy Archive metrics.
- [x] Implement Expert Review metrics.
- [x] Implement CoreDoc metrics.
- [x] Implement specification metrics.
- [x] Implement conformance metrics.
- [x] Implement agentic metrics.
- [x] Implement reference implementation metrics.
- [x] Implement supported institutional participation metrics.

### Coverage and verification

- [x] Define investigation coverage.
- [x] Define denominators.
- [x] Handle dynamic source inventories.
- [x] Implement supported maturity distributions.
- [x] Implement supported traceability coverage.
- [x] Define verification provenance.
- [x] Define result freshness.
- [x] Preserve historical execution results.
- [x] Distinguish unavailable from zero.

### Aggregation

- [x] Implement or reuse source adapters.
- [x] Implement normalization.
- [x] Implement deterministic calculation.
- [x] Implement deduplication.
- [x] Implement source failure handling.
- [x] Validate cross-collection aggregation.

### Generated outputs

- [x] Define public manifest schema.
- [x] Implement public metrics manifest.
- [x] Evaluate internal metrics requirements.
- [x] Implement publication filtering.
- [x] Implement schema validation.
- [x] Implement source provenance.
- [x] Implement deterministic serialization.

### Historical evolution

- [x] Define snapshot strategy.
- [x] Define historical snapshot schema.
- [x] Establish current baseline snapshot.
- [x] Evaluate historical reconstruction feasibility.
- [x] Document comparability boundaries.
- [x] Define change interpretation.
- [x] Prepare future time-series consumption.

### Public transparency

- [x] Create human-readable metric definitions.
- [x] Create public transparency documentation.
- [x] Document limitations.
- [x] Document interpretation guidance.
- [x] Document reproducibility instructions.

### README integration

- [x] Select appropriate headline metrics.
- [x] Integrate generated root README sections.
- [x] Integrate appropriate collection README metrics.
- [x] Remove obsolete manual duplication where justified.
- [x] Preserve historical values.
- [x] Validate generated section boundaries.

### Website integration

- [x] Inspect existing website data architecture.
- [x] Define website consumption contract.
- [x] Define public display metadata.
- [x] Define collection-level data groups.
- [x] Document missing and stale values.
- [x] Prepare Milestone 07 handoff.

### Automation

- [x] Implement generation command.
- [x] Implement non-mutating check mode.
- [x] Implement deterministic generation.
- [x] Validate source baseline integrity.
- [x] Evaluate regeneration cost.
- [x] Document execution commands.

### CI

- [x] Inspect existing CI workflows.
- [x] Establish appropriate metrics validation.
- [x] Define relevant triggers.
- [x] Validate minimum permissions.
- [x] Implement actionable failure reporting.
- [x] Preserve existing deployment behavior.

### Testing

- [x] Test registry definitions.
- [x] Test calculations.
- [x] Test deduplication.
- [x] Test coverage.
- [x] Test unavailable values.
- [x] Test verification freshness.
- [x] Test generated outputs.
- [x] Test invalid inputs.
- [x] Test deterministic generation.
- [x] Test integration workflow.
- [x] Independently reproduce representative metrics.

### Validation and closure

- [x] Perform adversarial metrics assessment.
- [x] Validate public interpretation.
- [x] Validate institutional consistency.
- [x] Validate technical integrity.
- [x] Execute applicable repository checks.
- [x] Correct identified problems.
- [x] Complete public metric audit.
- [x] Complete milestone report.
- [x] Document created and modified files.
- [x] Document outstanding decisions.
- [x] Prepare subsequent milestone handoff.
- [x] Perform final repository diff review.
- [x] Submit milestone for founder review.
