# Content gaps and metric candidates

## Gap and content-quality register

No source conclusion, historical document, interview, specialist statement or
financial artifact is changed to resolve these findings. A communication gap
can exist even when the underlying rule is technically well defined.

| Gap ID / kind | Affected assets and evidence | Impact / recommended follow-through | Milestone / dependencies / human role |
| --- | --- | --- | --- |
| KI-GAP-0001 / communication | Root README and homepage still lead with the specification; accepted identity includes investigation/preservation. | Broader reader value is underrepresented. Use accepted positioning and flagship routes in separately scoped public changes. | 04/07; accepted Milestone 01; maintainer/editor/designer. |
| KI-GAP-0002 / discovery | README links Code Evidence, Research and Legacy but lacks a direct Reviews route; ER-0001 is available in Learn. | Financial professionals can miss a useful entry. Add a source-backed reading route during public restructuring. | 04/07; KI-ASSET-0013/0014; editor. |
| KI-GAP-0003 / communication freshness | Network Experts summary names Research/Legacy/Reviews; actual Experts includes Code Evidence. Designer brief reflects an earlier Legacy emphasis. | Public grouping differs from accepted peer responsibilities and present four-collection structure. Reconcile source guidance in later milestones. | 04/07; INST-D002; maintainer/designer. |
| KI-GAP-0004 / explanation | Code observations and counterpoints reside in JSON/technical traceability. | Practical significance is hard to discover. Add contextual reading cards without changing source evidence. | 07/08; KI-VIS-0001; source-aware technical editor. |
| KI-GAP-0005 / knowledge/evidence | Research records preserve limited reading and 119 previously inaccessible sources. | Further source claims need appropriate original-source work; volume cannot establish quality. | 03; existing catalog/edition checks; research reviewer with original-source access. |
| KI-GAP-0006 / interpretation | Helper-only suspected defects and unreviewed candidate rules remain qualified. | Broad defect or new-domain claims would exceed evidence. Re-evaluate public-path applicability and context if later authorized. | 03; KI-OPEN-0003/0006; technical/domain reviewers. |
| KI-GAP-0007 / permissions metadata | Specialist comparisons preserve `publication_status: not_recorded`; existing Learn selection is a separate fact. | New channels need explicit authorization scope, not inference from an existing reader. | 08; source participant/maintainer permission and translation review. |
| KI-GAP-0008 / attribution | Git integration and source records contain maintainer, AI-assisted and external contributions. Career details lack an independent dossier. | Avoid exclusive discovery or credential claims. Substantiate role-specific evidence and personal claims separately. | 06; portfolio and co-authorship/source checks; founder and attributed contributors. |
| KI-GAP-0009 / metric units | 32 specification-catalog errors versus 24 unique Agentic references; release summaries use “24 portable errors” without that recut. | A tool's reference-count scope can be mistaken for full catalog size. Verify labels against source sets before public metrics; preserve historical summaries until an authorized correction. | 05; KI-MET-0021, actual catalog/Agentic checker logic; maintainer. |
| KI-GAP-0010 / metric/duplication risk | Research retains 114 review versions but 38 current considerations; catalog has 876 identities and recorded reading extents. | Counting versions as findings or discoveries as full readings inflates meaning. Preserve versions and count current identities with stated units. | 05; canonical catalog selectors; data/editorial review. |
| KI-GAP-0011 / historical context | Older research text and pre-0.9.8 execution records contain earlier case totals and maintained-language work. Licensing ADR also reflects its historical implementation architecture. | Historical material must remain historical. Qualify new present-facing references; do not erase history or recast an accepted historical ADR as a current package promise. | 04/06/08; exact baseline/commit review; maintainer/editor. |
| KI-GAP-0012 / external coverage | Issue bodies 15/16, Discussion 32 and PR 48 were inaccessible; public lists had loading/cache limits. | No conclusions from unread bodies. Revisit only as separately scoped source work; retain current access limitations. | 03/09; actual remote access; maintainer/reviewer. |
| KI-GAP-0013 / audience validation | Discovery journeys are internal simulations; no external readers were recruited. | Actual comprehension and interest remain unmeasured. Test real audience routes and record method/feedback before claiming validation. | 09; reviewed route/copy prototypes; actual participants. |
| KI-GAP-0014 / financial knowledge boundary | Guard external-dependency authoring, idempotency, distributed coordination, concrete posting and day-count behavior remain undefined/deferred at their documented boundaries. | An attractive topic is not a current feature. Route any future proposal through Core governance; no invented APIs/errors/semantics. | 03 then ordinary specification-first workflow if separately accepted; domain specialists/maintainer. |
| KI-GAP-0015 / community maturity | Club/Contests/Angel text includes future intentions; invitations for legal/accounting expertise do not establish completed specialist coverage. | Preserve unavailable events/funding and unfilled review areas. Do not market programs or a standing multidisciplinary board. | 07/08; actual establishment, resources and permissions; founder/program owners if later appointed. |
| KI-GAP-0016 / derived metadata freshness | Optional shared Experts check fails; read-only Research/Legacy previews differ only in `resolved.contract.repository_revision` (stored 55dd866, computed b36794d). | Saved `current` labels do not establish passing synchronization. Preserve source/curation states; review metadata regeneration separately, without claiming new financial validation. | 03/05 maintenance follow-through; exact preview diff and source-specific checks; maintainer. |

### Duplication assessment

Generated Learn readers, Markdown sources, source JSON and generated traceability
are legitimate representations with defined owners, not independent knowledge
assets to add together. Research snapshots/review versions intentionally preserve
history; deleting them would lose evidence. The global index and local indexes
have different navigation responsibilities. Repeated introductory copy can be
useful in context, but independently editing its identity creates drift; the
accepted institutional baseline should guide later synchronization.

The new inventory renders two views from one curation JSON and points to existing
record catalogs. It does not merge/delete source collections or copy complete
research catalogs. No source consolidation is performed in Milestone 02.

## Metric candidate register

All values below refer to commit
`c6441e7cc34e0d6b1592b5d906e2c4e403a53260`, inspected 2026-11-25. The optional
[derived snapshot](snapshot.json) and [tool](../../tools/knowledge-inventory.js)
reproduce the supported metadata counts. These are candidates for Milestone 05,
not public counters, quality scores, financial outcomes or a new CI service.

Canonical source abbreviations:

- **Libraries:** [repositories.json](../../../experts/code-evidence/repositories.json).
- **Rules:** [rule files](../../../experts/code-evidence/rules/) and [local curation](../../../experts/code-evidence/traceability.json).
- **Research:** [allPublications](../../../experts/research/allPublications.json), [allSeen](../../../experts/research/allSeen.json), [allFindings](../../../experts/research/allFindings.json).
- **Contract:** [CoreDoc](../../coreDoc/core-doc.md), [spec conventions](../../../spec/conventions.md), [manifest](../../../conformance/manifest.json), [Agentic registry](../../../agentic/operations.md).
- **Navigation:** [Experts JSON](../../../experts/traceability.json); existing local Legacy/Reviews indexes.

| ID / proposed display | Unit, source, inclusion and exclusion | Baseline value | Double-counting / interpretation limit | Automation / public suitability |
| --- | --- | --- | --- | --- |
| KI-MET-0001 / Cataloged code projects | Distinct `libraries[*].repository`; include catalog registrations, not only completed readings; exclude duplicate repository strings. | 115. | Entries may share ancestry; not independent implementations or completed investigations. | Yes; public only as cataloged projects with extent breakdown. |
| KI-MET-0002 / Pinned project editions | Library edition IDs; include all registered editions, exclude observations/functions. | 115. | Currently one per project; that equality is accidental and may change. | Yes; public with definition/pins, never quality proxy. |
| KI-MET-0003 / Complete scoped code readings | Edition `reading_status == complete`; exclude partial/not_started. | 38. | Bounded source-reading disposition, not full financial validation. | Yes; public only with scoped-reading label. |
| KI-MET-0004 / Partial code readings | Edition `reading_status == partial`; exclude complete/not_started. | 17. | Partial scope differs by source. | Yes; meaningful as completeness disclosure. |
| KI-MET-0005 / Unstarted registered readings | Edition `reading_status == not_started`. | 60. | Registration is neither reading nor an achievement of investigation. | Yes; disclose alongside total if used publicly. |
| KI-MET-0006 / Financial observation families | Canonical `CE-RULE-*` files; separate scope tags; exclude requirements and functions. | 43: nine existing_core_subject, 34 candidate_rule. | A family can have several observations/policies; none is automatically an accepted Core rule. | Yes; cautiously public with candidate split. |
| KI-MET-0007 / Code observations | Distinct `evidence[*].id` across canonical Rules; exclude helper/function multiplicity. | 403. | Qualifications vary and observations can share libraries/ancestry. | Yes; not “validated findings” without further evidence. |
| KI-MET-0008 / Local code comparison records | `traceability.json.records`; include mapped and not_mapped curation; exclude generated global compatibility records. | 356: 103 mapped, 253 not_mapped. | Different from 403 observations and 374 Code Evidence navigation records. | Yes; mainly methodological, explain unit before public use. |
| KI-MET-0009 / Stored bounded result summaries | Observation has a `conformance` object; exclude contextual probes without a faithful case score. | 117. | Reused vectors, controls, unsupported cases and different profiles prevent a pooled pass rate. Presence is not new execution or certification. | Count yes; public result aggregation needs additional reviewed semantics. |
| KI-MET-0010 / Publication identities cataloged | `allPublications.publications`; deduplicated compatible catalog identities, not session occurrence IDs. | 876. | Versions, unresolved identity conflicts and related works are not independent studies. | Yes; public with discovery-only label, never quality metric. |
| KI-MET-0011 / Reported source reading extent | `allSeen.works[*].status.best_reported_reading_extent`; count each work once, exclude repeated attempts from this display. | 462 abstract_only; 126 partial_text; one full_text_reviewed; 168 metadata_only; 119 inaccessible. | 589 report some text reading; greatest reported extent preserves prior attempts. Not independent verification that every source is accessible now. | Yes; useful disclosure with original-notebook scope. |
| KI-MET-0012 / Current origin findings | `allFindings.findings` where is_current; include session-scoped origins, not just local FND number. | 39. | Findings can share publication and combine into one consideration. | Yes; public only with validation limits. |
| KI-MET-0013 / Current critical considerations | `allFindings.reviews` where is_current; exclude earlier stored versions. | 38; 114 stored review versions exist. | Do not count 114 as current considerations or add EVD records as independent findings. | Yes; public with 23 ready / 14 more evidence / one not recommended qualifier. |
| KI-MET-0014 / Published interview records | Registered public Legacy interviews; exclude invitations and private communications. | Two records, currently two interviewees. | Interview and person are separate units even when equal now. Historical claims not independently verified. | Yes with source consent/attribution; no private-interview count inferred. |
| KI-MET-0015 / Specialist report and comparisons | Registered Reviews reports, numbered answers, comparison IDs and bindings counted separately. | One report; 22 answers; nine comparisons; ten bindings to nine CoreDoc rules. | Several passages from one person remain one professional perspective, not independent confirmations/audits. | Yes with scoped account and pending-validation labels. |
| KI-MET-0016 / Specification requirement IDs | Unique normative clause IDs from 47 `/spec` Markdown documents under repository syntax; exclude CoreDoc principles/rules and mere references. | 447. | MUST/SHOULD/MAY differ; count says nothing about external execution or completeness. | Yes; static maintenance metadata. |
| KI-MET-0017 / Foundation principles and rules | CoreDoc `CORE-XXX` principles and `CORE-XXX.N` rules, separately counted. | Five principles; 19 rules. | Do not add these to 447 to claim independent tested cases. | Yes with exact source and unit. |
| KI-MET-0018 / Specification documents | Markdown files under `/spec`, including indexes/conventions/glossary, excluding generated HTML. | 47. | Documents are not independent domains, studies or requirements. | Yes but low-value promotional metric. |
| KI-MET-0019 / Published acceptance artifacts | Manifest suite/file entries and distinct vector IDs; exclude unlisted files and runtime outcomes. | Six suites; 47 files; 1,874 vectors. | Schema versions are separate from Core release; a vector may reference several requirements. | Yes; public as acceptance cases, never passing financial tests. |
| KI-MET-0020 / Operation identifiers | Registry descriptor IDs versus unique manifest operation labels, separately counted. | 20 canonical; 35 manifest labels, including 15 local. | Local fixture labels are not additional public Agentic capabilities. | Yes with both units; no executable API count implied. |
| KI-MET-0021 / Error catalog and Agentic error references | Distinct codes in consolidated specification error table versus distinct `FINKORE_*` mentions across Agentic docs. | 32 cataloged; 24 Agentic references. | Existing Agentic checker output counts references, not the complete specification catalog. Do not copy the subset as total errors. | Yes; correct scope labels need maintainer review before public rollout. |
| KI-MET-0022 / Shared comparison navigation | Global records, binding entries and distinct target IDs; exclude an inference that each target is independently validated. | 431 comparisons; 278 bindings; 73 targets. | Local/global/historical interpretations differ; bindings from one source are not independent evidence. | Yes, but context/curation states essential; no combined “knowledge score”. |
| KI-MET-0023 / Current maintained implementations | Financial implementation/runner surfaces in the current repository; exclude removed history and third-party projects. | Zero. | This is a scope boundary, not evidence that nobody implements FinKore externally. | Scope inspection can be automated; disclose when explaining adoption responsibility. |
| KI-MET-0024 / Curated discovery annotations | Selected `KI-ASSET-*`, edges, flagship flags and briefs in this inventory only. | 27 assets; 16 edges; ten flagship selections; 12 briefs. | Counts describe editorial selection, not repository-wide knowledge volume or accepted/public articles. | Yes; primarily internal planning, not a quality scoreboard. |

No aggregate combines these units. Overall research quality, independent study
count, production adoption, founder-independent work, professional community
size and exhaustive open-question totals are not reliably derivable here.
The optional snapshot is a local baseline aid; Milestone 05 must review naming,
denominators, freshness, governance and public suitability before infrastructure.
