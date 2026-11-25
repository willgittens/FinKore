# Methodology decisions and improvement backlog

**Decision date:** 2026-11-25. IDs below identify non-normative methodology decisions,
not financial requirements or source findings. No founder acceptance of M03 is
recorded. Existing accepted institutional and financial governance remains in force.

## Methodology decisions

### METH-D001

- **Context:** Four collections already have useful distinct procedures, but no
  demonstrated common question-to-outcome lifecycle across all records.
- **Proposal:** Adopt the [federated framework](framework.md) and
  [qualitative evidence/claim model](evidence-and-uncertainty.md), preserving
  canonical local schemas, IDs, statuses and source-specific meaning.
- **Existing practice / evidence:** Pinned CE functions and explicit comparisons,
  versioned research review, approved Legacy accounts and numbered ER answers;
  [comparison](current-practices.md#collection-comparison), Cases A–E and M02 taxonomy.
- **Alternatives:** Keep disconnected explanations; replace every collection
  with one schema; create a new central source registry.
- **Rationale:** A shared explanatory lifecycle helps readers compare reasoning
  without flattening source types or duplicating source truth.
- **Consequences:** Common worksheets are optional aids, not required catalog
  migrations; claim states are not source enums. Missing historical metadata stays
  missing. No staffing, pipeline or normative changes are implied.
- **Status:** Proposed; pending founder review.
- **Required approval:** Founder, because adoption establishes an institutional
  account of how FinKore evaluates knowledge. Approval does not retrospectively
  certify records or accept pending M02 judgments.

### METH-D002

- **Context:** AI participation and analyst review are demonstrated, while
  independent human validation, full model provenance and review capacity are uneven.
- **Proposal:** Adopt [proportionate review levels](governance-and-review.md#review-levels)
  and [AI/ethics disclosure principles](ai-and-ethics.md): accountable human judgment
  for consequential use, explicit actual review extent, material conflicts and
  permission uncertainty. Hold or narrow only the unsupported claim.
- **Existing practice / evidence:** Codex attribution in CE-COMPARISON-0001,
  research pending validation, Legacy approval controls, Reviews translation and
  publication limits. No independent methods team is demonstrated.
- **Alternatives:** Self-review alone for all uses; external specialist approval
  for every routine note; treat another model as independent validation.
- **Rationale:** Rigor should match financial, attribution and publication risk
  without preventing routine investigation or inventing reviewer availability.
- **Consequences:** Future consequential claims need identified accountable review;
  missing expertise is a stated limitation or claim-specific hold. Existing ongoing
  consultation is not a new blanket release gate. Disclosure is not proof of independence.
- **Status:** Proposed; pending founder review.
- **Required approval:** Founder, because this sets institutional accountability
  and future review effort. No specialist commitment, contact or funding is implied.

### METH-D003

- **Context:** Source/version freshness is checked locally, but question closure,
  common contradiction/correction handling and method adoption are not uniformly documented.
- **Proposal:** Adopt the [negative-finding/reopening protocol](evidence-and-uncertainty.md#contradictions-negative-findings-and-reopening),
  [correction protocol](governance-and-review.md#criticism-and-correction) and
  [version policy](#methodology-versioning), retaining original evidence and
  making later rationale support distinct from causal provenance.
- **Existing practice / evidence:** REV-0011's bounded negative consideration,
  immutable catalog versions, fingerprint rechecks, explicit ER comparison limits
  and missing originating acceptance chain in Case D.
- **Alternatives:** Informal edits without a common explanation; mandatory historic
  reconstruction of every requirement; a separate formal dispute body.
- **Rationale:** Preserved reasons and impact review make corrections inspectable
  without fabricating history or requiring disproportionate administration.
- **Consequences:** Future substantive corrections link original, trigger, decision
  and successor; routine typos stay routine. No automated notifications, migration
  engine, new normative gate or retrospective approval is introduced.
- **Status:** Proposed; pending founder review.
- **Required approval:** Founder, because this establishes continuing methodological
  commitments and how effective versions are recorded. Acceptance must name scope.

### METH-D004

- **Context:** The request illustrates a large directory tree and fifteen templates;
  duplicate catalogs and unnecessary procedure would increase maintenance cost.
- **Execution choice:** Consolidate the deliverable into twelve English Markdown
  documents, with collection profiles and compatible worksheets in shared files.
- **Existing practice / evidence:** Local JSON schemas, Legacy interview template,
  Reviews report guidance, M02 inventory and existing institutional index.
- **Alternatives:** One file per subsection/template; a new structured methodology
  registry and validator.
- **Rationale / consequences:** Fewer moving parts, links to canonical procedures,
  no new dependency or tool. Root AGENTS already points to the institutional index;
  one index row provides agent discovery without competing agent instructions.
- **Status:** Executed documentation choice under the user's milestone authorization;
  not founder acceptance of METH-D001–003.
- **Required approval:** Ordinary milestone review; no separate prior permission.

### METH-D005

- **Context:** Root guidance discourages closure reports and retained completed plans;
  this explicit milestone request requires a report and complete master checklist.
- **Execution choice:** Include only the requested M03 report/checklist as a bounded
  exception, with no release summary or extra provenance/closure artifact.
- **Evidence:** User milestone sections 23–24 and execution instructions; precedent
  in M01 INST-D008 and M02's bounded reporting exception.
- **Alternatives:** Omit required report; create additional audit/closure reports.
- **Rationale / consequences:** Satisfy the user's explicit deliverables while
  keeping the ordinary repository rule for other work. Temporary execution notes
  remain outside the repository.
- **Status:** Executed documentation choice under explicit user instructions.
- **Required approval:** No separate permission; founder reviews the milestone result.

## Methodology versioning

Current package version: **0.1.0-proposed**; preparation date 2026-11-25;
**effective date: unassigned**; approval reference: none. This identifies the
proposal, not a claim that all historical work followed it. It is unrelated to
Core, conformance formats, catalog schemas and maintenance package versions.

On explicit founder adoption, record the actual approval text/reference, date,
scope, accepted/rejected/deferred decisions, effective version/date and affected
collections here and synchronize the index/report status. Never infer acceptance
from a commit, checklist completion, generated output or passing checks. Partial
approval retains the remaining proposals as pending. M01 and M02 approval states
remain separate.

For later changes record version, actual effective date, change description,
source rationale, affected collections, compatibility, reviewer/approval scope,
historical applicability and migration needs. Editorial corrections use a patch;
compatible procedural additions use a minor version; consequential incompatible
method changes require explicit founder review and an appropriate version change.
Before initial adoption, revisions remain proposed. Existing contribution and
financial compatibility policy always own financial changes.

Apply accepted new practices prospectively and proportionately. Historical records
keep original dates, scope and statuses. If migration is useful, propose a bounded
sample, cost, preserved fields, review and rollback before implementation; neither
adoption nor regeneration authorizes bulk relabeling or backfilled evidence.

## Improvement backlog

This is a prioritized methodology gap register, not an implementation plan or new
requirement inventory. H = potential material credibility/financial/rights risk;
M = important usability/maintenance limit. Effort is relative (small/medium/large),
not an invented estimate of staffing. “Human” identifies the judgment needed;
automation opportunities never decide meaning, consent or financial acceptance.

| ID / priority | Source and gap; risk | Action type and recommended next step | Dependencies / complexity / human responsibility / approval |
| --- | --- | --- | --- |
| METH-G001 / H | Current practices: common lifecycle not uniformly established; polished copy could overstate compliance. | Documentation clarification delivered; proposed method adoption pending. Keep state labels on reuse. | METH-D001; small; maintainer/founder approves effective method. |
| METH-G002 / H | Code/Research selection rationales uneven; open-source/popularity/language bias. | Method proposal delivered; future per-investigation selection notes, contrasting sources and exclusions. | Question scope; medium; investigator judgment, maintainer review; no bulk backfill. |
| METH-G003 / H | Shared indexes group identities but do not establish source independence. | Method proposal delivered; document ancestry/dependencies/common studies when material. Optional detection tooling is future implementation. | Original sources; medium; reviewer determines dependence; tooling separately reviewed. |
| METH-G004 / H | Case A retains bounded execution summaries, without a newly inspected full harness/run archive. | Documentation clarification delivered; future execution records should identify inputs/profile/environment/results and reproducibility limits. | Consumer-owned harness/rights; medium; technical reviewer; no maintained runner proposed. |
| METH-G005 / H | Case B equations/calculations and incident recollection not independently validated. | Future targeted financial/numerical review if a consequential claim depends on them; preserve current limits meanwhile. | Suitable available specialist and authorization; medium/large; actual specialist judgment, not catalog automation. |
| METH-G006 / H | Case C lifecycle/DOI context unresolved. | Future original-source clarification before positive editorial use; preserve negative finding now. | Lawful source access; small/medium; analyst and reviewer; no finding rewrite in M03. |
| METH-G007 / H | Case D lacks complete dated originating evidence→acceptance chain. | Documentation clarification delivered; optional bounded historical research if valuable, never fabricate causation. | Git/source history; large; maintainer review; any migration separately authorized. |
| METH-G008 / H | AI/human review metadata uneven; same-agent review could imply independence. | Proposed prospective disclosure and claim-proportionate human review; no retrospective model guesses. | METH-D002 and actual capacity; medium; accountable maintainer; founder adoption required. |
| METH-G009 / H | Reviews displayed quotation checks do not verify translation fidelity. | Future targeted bilingual review for consequential reuse; preserve original/displayed distinction now. | Original text and authorized reviewer; medium; human translation judgment. |
| METH-G010 / H | Publication authorization and editorial eligibility differ; ER metadata may say not recorded. | Check actual approval scope before new reuse; propose a compatible permission note only if needed. | Maintainer/participant evidence; medium; rights/editorial judgment; no inferred consent or outreach. |
| METH-G011 / M | Collection update rules exist, but common criticism/correction/reopening is uneven. | Method proposal delivered with minimal worksheets; operational integrations are future work only. | METH-D003; small to start; maintainer judgment; no SLA/service implied. |
| METH-G012 / M | Research skill entry wording assumes staging manifests while imported catalog is canonical. | Future small instruction alignment under collection AGENTS; preserve source versions. | Existing workflows; small; maintainer review; no pipeline change in M03. |
| METH-G013 / M | M02 KI-GAP-0016: optional Experts check has stale generated contract-revision metadata. | Future source-aware maintenance check/rebuild and diff review; do not renew curated fingerprints to silence failure. | Existing builders and unchanged clauses; small/medium; maintainer reviews generated-only repair separately. |
| METH-G014 / M | M02 distinguishes 32 spec error codes from 24 Agentic-referenced codes; unqualified counts can mislead. | Carry denominators and source units into M05 metrics; no release-history rewrite or new count service. | M02 definitions; small; maintainer/editorial review; later metrics implementation separately scoped. |
| METH-G015 / H | Conflict/sponsorship/recruitment disclosures not uniformly recorded; independence claims could overreach. | Proposed prospective material-interest notes; broader sponsorship policy requires separate governance work. | METH-D002 / M06; medium; contributor disclosure and founder decision; no sponsor audit claimed. |
| METH-G016 / M | Review capacity limited and M02/M03 acceptance pending. | Incremental use on next routine/public/consequential investigation; evaluate effort before tooling or historical migration. | Founder review and available contributors; medium; maintainer priority; no promise of staffed roles. |

No backlog item implements a pipeline change, historical migration, consent store,
public metrics system, new source finding or financial requirement in M03. Source
fingerprints/versions and existing optional validators remain authoritative for
freshness. Counts of gaps or completed worksheets are not evidence-quality scores.
