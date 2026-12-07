# Dependency map and execution order

The **task DAG in `tasks.json` is authoritative**; a milestone-level summary can contain apparent back-and-forth because M13 has early baseline and late comparison phases. That is not a task cycle. Run the planning validator for complete acyclic/valid-ID and tier checks. IDs below are existing tasks, not new work items.

```mermaid
flowchart TD
  A[M01 delta and scope decisions] --> B[M13 method; quantitative branch waived for this delivery]
  A --> C[M02 local SEO checks and M03 semantic map]
  C --> D[M04 page model and M06 evidence map]
  D --> E[M05 bounded reference chapter]
  E --> F[M04 two application readers]
  D --> G[M06 two drafts then M07 human approval]
  F --> H[M07 content integration]
  G --> H
  C --> I[M08 model then static explorer]
  F --> J[M09 static checklist and M10 applied prompts]
  H --> L[M14 candidate and complete local gates]
  I --> L
  J --> L
  L --> N[M14 final stable tree without active plans]
  N --> O[Exact release/deploy authorization and upload]
  O --> K[M02 live hostname verification]
  K --> V[M14 live verification and verified T0]
  V --> P[Optional separately selected quantitative study]
  V --> Q[Durable monitoring responsibility]
```

## Recommended critical paths

Two paths converge before external delivery. This is a dependency/resource assessment, not a critical-path duration calculation; task sizes are not estimates of elapsed time.

1. Human/evidence path: `FK22-M01-T001` → scope/boundary decisions `FK22-M01-T004/T005` → `FK22-M13-T001/T002` → accepted current-delivery waiver → `FK22-M14-T004/T005` → `FK22-M02-T005` → `FK22-M14-T006`. The pre-change sample is waived, not retrospectively supplied; future quantitative work requires its own prospective conditions.
2. Content path: `FK22-M03-T001` → `FK22-M06-T001/T002/T003` → `FK22-M07-T003` → `FK22-M07-T004` → `FK22-M14-T001/T002/T004`. In parallel, `FK22-M04-T001/T002` and `FK22-M05-T001/T002` feed `FK22-M04-T003`, required for content integration. Human source/interpretation approval is likely the bottleneck.
3. Engineering convergence: `FK22-M02-T003`, `FK22-M08-T001/T002/T003`, `FK22-M09-T001/T002/T003`, `FK22-M10-T001/T002/T003/T004` and audience journeys feed candidate acceptance.
4. After delivery: `FK22-M14-T006` → `FK22-M14-T007` handoff and `FK22-M13-T006` post-indexing comparison. They are never prerequisites for pre-tag publication.

Slash-compressed references above describe a sequence/group, not a new combined identifier; the exact atomic IDs and edges are in the manifest/master list.

## Parallel execution opportunities

Local M02 checks, M03/M06 evidence mapping, M08 model assessment and M13 method/access can proceed after their specific prerequisites. No agent delegation is assumed or required by this plan; “parallel” means independent work streams a future authorized team could schedule. Editorial drafting can proceed while local SEO verification is implemented. M11 link preservation and M12 strategy reuse existing accepted sources. External review/outreach can progress throughout an authorized public cycle but never substitutes for source rights or a required task.

Knowledge Explorer implementation waits for relationship-model mapping and approved page/source selections. Static tools wait for verified sources/boundaries; financial runtime demos remain Future. AP/Expense diagrams and additional articles do not block MVP pages. The quantitative prerequisite for this delivery is explicitly waived; website/host actions still require actual hosting controls and exact action approval. Final comparative observations require verified T0 plus real indexing context.

## Cross-milestone prerequisites (summary)

| Milestone | External milestone dependencies in task edges | Execution note |
| --- | --- | --- |
| FK22-M01 | none | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M02 | FK22-M01, FK22-M03, FK22-M07, FK22-M14 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M03 | FK22-M01, FK22-M04, FK22-M08, FK22-M10 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M04 | FK22-M01, FK22-M02, FK22-M03, FK22-M05, FK22-M06, FK22-M07, FK22-M12 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M05 | FK22-M01, FK22-M03, FK22-M04, FK22-M06, FK22-M12 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M06 | FK22-M01, FK22-M03, FK22-M05, FK22-M07, FK22-M12 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M07 | FK22-M01, FK22-M02, FK22-M03, FK22-M04, FK22-M06 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M08 | FK22-M01, FK22-M02, FK22-M03, FK22-M04, FK22-M13 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M09 | FK22-M01, FK22-M04, FK22-M05, FK22-M06, FK22-M10 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M10 | FK22-M01, FK22-M03, FK22-M04, FK22-M05, FK22-M13 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M11 | FK22-M03, FK22-M06, FK22-M12 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M12 | FK22-M01, FK22-M05, FK22-M06, FK22-M07, FK22-M14 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M13 | FK22-M01, FK22-M02, FK22-M14 | Consult individual task prerequisites; optional tasks are excluded from release gating. |
| FK22-M14 | FK22-M01, FK22-M02, FK22-M03, FK22-M04, FK22-M05, FK22-M07, FK22-M08, FK22-M09, FK22-M10, FK22-M11, FK22-M12 | Consult individual task prerequisites; optional tasks are excluded from release gating. |

## External and approval edges

Credentials/terms/region/provider sessions: M13-T003/T004. Verified host/WAF/bot/console observations: M01-T002, M02-T005/T006. New substantive wording/architecture/application label/article receipts: D001–D003 and M07-T003; already accepted copy needs no repeat approval. Source/participant reuse and scoped professional review: M11/M12 only when actually selected. Exact deployment/release: M14-T005, after final-tree gate. Post-deployment observations: M14-T006 and M13-T006. D005/D007/D008 select optional discovery, interpretation, reporting and external actions; pending optional decisions do not gate the unchanged MVP.


Current maintainer decision (2026-12-01): M02-T006 webmaster setup is explicitly
deferred and outside implementation/candidate/release gating. The M14-T001 dependency
on it is removed. Earlier M02 handoff text records the initial pending state; this
later instruction supersedes its mandatory priority only, without marking ownership,
inspection or indexing verified. The M13 initial baseline and host/crawler task remain
required before significant public changes.

## Accepted current-delivery waiver

M13-T003/T006 are deferred Extended work; T004/T005 are excluded from this
candidate. M02-T005 and M14-T004 no longer depend on M13-T005. Host/recovery and
exact delivery/live verification remain required. These explicit scope edges
supersede earlier pre-baseline operational ordering, without waiving permissions
or financial/source/security verification.

## Source-controlled Hostinger activation — 2026-12-07

The maintainer identified Hostinger shared hosting and reported that server files
come from the existing Actions upload. The redirect is now prepared in
`learn/.htaccess`. Activate it in the separately authorized exact site delivery:
M14-T004 local final tree → M14-T005 upload → M02-T005 actual hostname checks →
M14-T006 complete live verification → M14-T007 handoff. This removes a sequencing
cycle; it does not mark the host verified before upload or waive any live checks.
