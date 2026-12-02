# FinKore 2.2 — master task list

**Status:** awaiting_human 1, blocked_external 2, deferred 10, done 39, optional 17, planned 9.

Foundation and MVP are the proposed release slice; Extended is optional; Future is deferred. Pre-release work and post-delivery follow-up are distinct. See [scope](SCOPE-AND-PRIORITIES.md), [decisions](MAINTAINER-DECISIONS.md) and [dependencies](DEPENDENCY-MAP.md).

| Task | Action | Tier | Priority | Size | Owner | Status | Depends on |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [x] [FK22-M01-T001](milestones/M01-repository-assessment.md#fk22-m01-t001) | Reconcile baseline deltas before execution | Foundation | P0 | S | CODEX | done | — |
| [x] [FK22-M01-T002](milestones/M01-repository-assessment.md#fk22-m01-t002) | Confirm deployed-host and release observations | Foundation | P0 | S | HYBRID | done | FK22-M01-T001 |
| [x] [FK22-M01-T003](milestones/M01-repository-assessment.md#fk22-m01-t003) | Capture a focused accessibility and performance baseline | Foundation | P1 | M | HYBRID | done | FK22-M01-T001 |
| [x] [FK22-M01-T004](milestones/M01-repository-assessment.md#fk22-m01-t004) | Ratify preservation and architecture boundaries | Foundation | P0 | S | MAINTAINER | done | FK22-M01-T001 |
| [x] [FK22-M01-T005](milestones/M01-repository-assessment.md#fk22-m01-t005) | Approve an achievable review queue and release slice | Foundation | P0 | S | MAINTAINER | done | FK22-M01-T003, FK22-M01-T004 |
| [x] [FK22-M02-T001](milestones/M02-technical-seo.md#fk22-m02-t001) | Define the crawler and metadata contract for existing generators | Foundation | P0 | M | CODEX | done | FK22-M01-T001, FK22-M01-T004 |
| [x] [FK22-M02-T002](milestones/M02-technical-seo.md#fk22-m02-t002) | Correct stale reader and social-preview wording | MVP | P1 | S | CODEX | done | FK22-M02-T001, FK22-M03-T001 |
| [x] [FK22-M02-T003](milestones/M02-technical-seo.md#fk22-m02-t003) | Extend SEO regressions across the complete public tree | Foundation | P0 | M | CODEX | done | FK22-M02-T001 |
| [x] [FK22-M02-T004](milestones/M02-technical-seo.md#fk22-m02-t004) | Complete accurate entity and content structured data | MVP | P1 | M | CODEX | done | FK22-M02-T001, FK22-M03-T002, FK22-M07-T001 |
| [ ] [FK22-M02-T005](milestones/M02-technical-seo.md#fk22-m02-t005) | Resolve hostname and live crawler-access decisions after baseline | Foundation | P0 | M | HYBRID | blocked_external | FK22-M02-T001, FK22-M13-T005 |
| [ ] [FK22-M02-T006](milestones/M02-technical-seo.md#fk22-m02-t006) | Set up owner-verified webmaster inspection | Extended | P2 | S | MAINTAINER | deferred | FK22-M01-T005, FK22-M02-T001 |
| [ ] [FK22-M02-T007](milestones/M02-technical-seo.md#fk22-m02-t007) | Add a curated documentation discovery index if useful | Extended | P2 | S | CODEX | optional | FK22-M02-T003, FK22-M03-T003 |
| [ ] [FK22-M02-T008](milestones/M02-technical-seo.md#fk22-m02-t008) | Evaluate IndexNow against demonstrated freshness needs | Future | P3 | S | MAINTAINER | deferred | FK22-M02-T006, FK22-M14-T006 |
| [x] [FK22-M03-T001](milestones/M03-semantic-identity.md#fk22-m03-t001) | Map semantic territories onto existing evidence and topics | MVP | P1 | M | CODEX | done | FK22-M01-T001, FK22-M01-T004 |
| [x] [FK22-M03-T002](milestones/M03-semantic-identity.md#fk22-m03-t002) | Define stable, evidence-backed entity identity | MVP | P1 | S | HYBRID | done | FK22-M03-T001 |
| [x] [FK22-M03-T003](milestones/M03-semantic-identity.md#fk22-m03-t003) | Integrate clear related links and visible breadcrumb paths | MVP | P1 | M | CODEX | done | FK22-M03-T001, FK22-M04-T001 |
| [ ] [FK22-M03-T004](milestones/M03-semantic-identity.md#fk22-m03-t004) | Improve discovery of the existing glossary | Extended | P2 | S | CODEX | optional | FK22-M03-T001, FK22-M03-T003 |
| [x] [FK22-M03-T005](milestones/M03-semantic-identity.md#fk22-m03-t005) | Verify representative audience journeys | MVP | P1 | S | HYBRID | done | FK22-M03-T003, FK22-M08-T003, FK22-M10-T004 |
| [x] [FK22-M04-T001](milestones/M04-applications.md#fk22-m04-t001) | Specify the accepted Applied knowledge page model | MVP | P1 | M | HYBRID | done | FK22-M01-T005, FK22-M03-T001 |
| [x] [FK22-M04-T002](milestones/M04-applications.md#fk22-m04-t002) | Map ten candidate applications to actual evidence | MVP | P1 | M | CODEX | done | FK22-M04-T001, FK22-M06-T001 |
| [x] [FK22-M04-T003](milestones/M04-applications.md#fk22-m04-t003) | Produce the two approved MVP application readers | MVP | P1 | L | HYBRID | done | FK22-M04-T002, FK22-M05-T002, FK22-M02-T003 |
| [ ] [FK22-M04-T004](milestones/M04-applications.md#fk22-m04-t004) | Extend application coverage only after the MVP is useful | Extended | P2 | L | HYBRID | optional | FK22-M04-T003, FK22-M07-T004 |
| [ ] [FK22-M04-T005](milestones/M04-applications.md#fk22-m04-t005) | Keep complete AP and Expense system guides out of the MVP | Future | P3 | XL | HYBRID | deferred | FK22-M04-T002, FK22-M05-T003, FK22-M12-T003 |
| [x] [FK22-M05-T001](milestones/M05-reference-architecture.md#fk22-m05-t001) | Validate the accepted responsibility view against current artifacts | MVP | P1 | M | HYBRID | done | FK22-M01-T004, FK22-M03-T001 |
| [x] [FK22-M05-T002](milestones/M05-reference-architecture.md#fk22-m05-t002) | Publish a bounded reference architecture in existing guidance | MVP | P1 | L | HYBRID | done | FK22-M05-T001, FK22-M06-T001 |
| [ ] [FK22-M05-T003](milestones/M05-reference-architecture.md#fk22-m05-t003) | Add illustrative AP and Expense responsibility examples | Extended | P2 | M | HYBRID | optional | FK22-M05-T002, FK22-M04-T002 |
| [ ] [FK22-M05-T004](milestones/M05-reference-architecture.md#fk22-m05-t004) | Commission a bounded architecture challenge when available | Extended | P2 | M | EXTERNAL_SPECIALIST | optional | FK22-M05-T002, FK22-M12-T001 |
| [ ] [FK22-M05-T005](milestones/M05-reference-architecture.md#fk22-m05-t005) | Defer a named architecture framework and executable examples | Future | P3 | XL | MAINTAINER | deferred | FK22-M05-T004 |
| [x] [FK22-M06-T001](milestones/M06-knowledge-base.md#fk22-m06-t001) | Reconcile six clusters and fifteen flagship proposals | MVP | P1 | M | CODEX | done | FK22-M01-T001, FK22-M03-T001 |
| [x] [FK22-M06-T002](milestones/M06-knowledge-base.md#fk22-m06-t002) | Prepare two complete engineering briefs | MVP | P1 | M | CODEX | done | FK22-M06-T001, FK22-M01-T005 |
| [x] [FK22-M06-T003](milestones/M06-knowledge-base.md#fk22-m06-t003) | Draft and critically review the two bounded manuscripts | MVP | P1 | L | HYBRID | done | FK22-M06-T002, FK22-M05-T001 |
| [ ] [FK22-M06-T004](milestones/M06-knowledge-base.md#fk22-m06-t004) | Expand topic briefs in evidence and capacity order | Extended | P2 | L | HYBRID | optional | FK22-M06-T003, FK22-M07-T004 |
| [ ] [FK22-M06-T005](milestones/M06-knowledge-base.md#fk22-m06-t005) | Defer a recurring Research Digest until sustainable | Future | P3 | M | MAINTAINER | deferred | FK22-M12-T002, FK22-M07-T005 |
| [x] [FK22-M07-T001](milestones/M07-publications.md#fk22-m07-t001) | Audit date and publication-discovery semantics | Foundation | P0 | S | CODEX | done | FK22-M01-T001 |
| [x] [FK22-M07-T002](milestones/M07-publications.md#fk22-m07-t002) | Extend release discovery while preserving historical publication IDs | MVP | P1 | M | CODEX | done | FK22-M07-T001, FK22-M02-T003 |
| [x] [FK22-M07-T003](milestones/M07-publications.md#fk22-m07-t003) | Obtain human approval for the two new manuscripts | MVP | P1 | M | MAINTAINER | done | FK22-M06-T003 |
| [x] [FK22-M07-T004](milestones/M07-publications.md#fk22-m07-t004) | Integrate approved content into the existing editorial experience | MVP | P1 | M | CODEX | done | FK22-M07-T003, FK22-M07-T002, FK22-M04-T003 |
| [ ] [FK22-M07-T005](milestones/M07-publications.md#fk22-m07-t005) | Improve reading paths and featured selections if justified | Extended | P2 | M | CODEX | optional | FK22-M07-T004, FK22-M03-T005 |
| [ ] [FK22-M07-T006](milestones/M07-publications.md#fk22-m07-t006) | Defer localization until a human review path exists | Future | P3 | L | HYBRID | deferred | FK22-M07-T005 |
| [x] [FK22-M08-T001](milestones/M08-knowledge-explorer.md#fk22-m08-t001) | Map existing identities and directed relationship semantics | MVP | P1 | M | CODEX | done | FK22-M01-T001, FK22-M01-T004 |
| [x] [FK22-M08-T002](milestones/M08-knowledge-explorer.md#fk22-m08-t002) | Generate a simple linked-document explorer from public selections | MVP | P1 | L | CODEX | done | FK22-M08-T001, FK22-M03-T003, FK22-M04-T002, FK22-M02-T003 |
| [x] [FK22-M08-T003](milestones/M08-knowledge-explorer.md#fk22-m08-t003) | Verify relationship truth, permissions and accessible navigation | MVP | P1 | M | CODEX | done | FK22-M08-T002 |
| [ ] [FK22-M08-T004](milestones/M08-knowledge-explorer.md#fk22-m08-t004) | Evaluate richer filtering and version awareness | Extended | P2 | L | CODEX | optional | FK22-M08-T003, FK22-M13-T005 |
| [ ] [FK22-M08-T005](milestones/M08-knowledge-explorer.md#fk22-m08-t005) | Defer a graphical knowledge graph and semantic backend | Future | P3 | XL | MAINTAINER | deferred | FK22-M08-T004 |
| [x] [FK22-M09-T001](milestones/M09-engineering-tools.md#fk22-m09-t001) | Assess tool candidates against architecture and evidence | MVP | P1 | S | HYBRID | done | FK22-M01-T004, FK22-M05-T001 |
| [x] [FK22-M09-T002](milestones/M09-engineering-tools.md#fk22-m09-t002) | Create an evidence-backed auditability checklist | MVP | P1 | M | HYBRID | done | FK22-M09-T001, FK22-M04-T002, FK22-M06-T002 |
| [x] [FK22-M09-T003](milestones/M09-engineering-tools.md#fk22-m09-t003) | Verify checklist correctness, privacy and export parity | MVP | P1 | S | CODEX | done | FK22-M09-T002 |
| [ ] [FK22-M09-T004](milestones/M09-engineering-tools.md#fk22-m09-t004) | Design future financial demos only under consumer-owned scope | Future | P3 | XL | HYBRID | deferred | FK22-M09-T001, FK22-M05-T005 |
| [ ] [FK22-M09-T005](milestones/M09-engineering-tools.md#fk22-m09-t005) | Evaluate unscored architecture and AI-boundary questionnaires | Extended | P2 | M | HYBRID | optional | FK22-M09-T003, FK22-M05-T002, FK22-M10-T004 |
| [x] [FK22-M10-T001](milestones/M10-prompt-library.md#fk22-m10-t001) | Inventory existing prompts and choose a lean taxonomy | MVP | P1 | S | CODEX | done | FK22-M01-T001, FK22-M03-T001 |
| [x] [FK22-M10-T002](milestones/M10-prompt-library.md#fk22-m10-t002) | Define prompt metadata, versioning and evaluation template | MVP | P1 | S | CODEX | done | FK22-M10-T001 |
| [x] [FK22-M10-T003](milestones/M10-prompt-library.md#fk22-m10-t003) | Add three applied prompts with bounded UX changes | MVP | P1 | M | HYBRID | done | FK22-M10-T002, FK22-M04-T003, FK22-M05-T002 |
| [x] [FK22-M10-T004](milestones/M10-prompt-library.md#fk22-m10-t004) | Evaluate source fidelity and adversarial prompt behavior | MVP | P1 | M | HYBRID | done | FK22-M10-T003 |
| [ ] [FK22-M10-T005](milestones/M10-prompt-library.md#fk22-m10-t005) | Run optional cross-provider prompt trials | Extended | P2 | M | HYBRID | optional | FK22-M10-T004, FK22-M13-T003 |
| [x] [FK22-M11-T001](milestones/M11-human-knowledge.md#fk22-m11-t001) | Improve links to existing approved human knowledge | MVP | P1 | S | CODEX | done | FK22-M03-T001, FK22-M03-T003 |
| [ ] [FK22-M11-T002](milestones/M11-human-knowledge.md#fk22-m11-t002) | Refine interview lifecycle only where a current gap is evidenced | Extended | P2 | S | HYBRID | optional | FK22-M11-T001 |
| [ ] [FK22-M11-T003](milestones/M11-human-knowledge.md#fk22-m11-t003) | Assess a verifiable financial software timeline | Extended | P2 | M | CODEX | optional | FK22-M11-T001, FK22-M06-T001 |
| [ ] [FK22-M11-T004](milestones/M11-human-knowledge.md#fk22-m11-t004) | Defer timeline publication until evidence and consent are adequate | Future | P3 | L | HYBRID | deferred | FK22-M11-T003, FK22-M12-T003 |
| [ ] [FK22-M11-T005](milestones/M11-human-knowledge.md#fk22-m11-t005) | Consider new founder wording only for an evidenced reader problem | Extended | P3 | S | MAINTAINER | optional | FK22-M11-T001, FK22-M03-T005 |
| [x] [FK22-M12-T001](milestones/M12-external-authority.md#fk22-m12-t001) | Consolidate a modest external review and distribution strategy | MVP | P1 | S | CODEX | done | FK22-M01-T005, FK22-M06-T001 |
| [ ] [FK22-M12-T002](milestones/M12-external-authority.md#fk22-m12-t002) | Conduct one specifically authorized distribution or outreach action | Extended | P2 | S | MAINTAINER | optional | FK22-M12-T001, FK22-M14-T006 |
| [ ] [FK22-M12-T003](milestones/M12-external-authority.md#fk22-m12-t003) | Obtain and handle a scoped external expert review | Extended | P2 | M | EXTERNAL_SPECIALIST | optional | FK22-M12-T001, FK22-M07-T004 |
| [ ] [FK22-M12-T004](milestones/M12-external-authority.md#fk22-m12-t004) | Evaluate archival deposit and citation-friendly artifacts | Future | P3 | M | MAINTAINER | deferred | FK22-M12-T001, FK22-M14-T006 |
| [ ] [FK22-M12-T005](milestones/M12-external-authority.md#fk22-m12-t005) | Support one voluntary consumer attempt | Extended | P2 | L | HYBRID | optional | FK22-M12-T001, FK22-M05-T002, FK22-M14-T006 |
| [x] [FK22-M13-T001](milestones/M13-ai-visibility.md#fk22-m13-t001) | Define benchmark methodology and metric denominators | Foundation | P0 | M | CODEX | done | FK22-M01-T001, FK22-M01-T004 |
| [x] [FK22-M13-T002](milestones/M13-ai-visibility.md#fk22-m13-t002) | Prepare versioned queries and an observation schema | Foundation | P0 | M | CODEX | done | FK22-M13-T001 |
| [ ] [FK22-M13-T003](milestones/M13-ai-visibility.md#fk22-m13-t003) | Confirm permitted provider access, cost and retention | Foundation | P0 | S | MAINTAINER | awaiting_human | FK22-M13-T001, FK22-M01-T005 |
| [ ] [FK22-M13-T004](milestones/M13-ai-visibility.md#fk22-m13-t004) | Capture the actual pre-change baseline | Foundation | P0 | L | HYBRID | blocked_external | FK22-M13-T002, FK22-M13-T003, FK22-M01-T002 |
| [ ] [FK22-M13-T005](milestones/M13-ai-visibility.md#fk22-m13-t005) | Review and freeze the baseline summary | Foundation | P0 | M | HYBRID | planned | FK22-M13-T004 |
| [ ] [FK22-M13-T006](milestones/M13-ai-visibility.md#fk22-m13-t006) | Repeat matched observations after indexing and report limits | MVP | P1 | L | HYBRID | planned | FK22-M13-T005, FK22-M14-T006 |
| [ ] [FK22-M13-T007](milestones/M13-ai-visibility.md#fk22-m13-t007) | Add a small visibility report or dashboard only if useful | Extended | P2 | M | CODEX | optional | FK22-M13-T005, FK22-M02-T006 |
| [ ] [FK22-M14-T001](milestones/M14-release.md#fk22-m14-t001) | Assemble the MVP candidate and requirement-to-check map | Foundation | P0 | M | CODEX | planned | FK22-M01-T005, FK22-M02-T002, FK22-M02-T004, FK22-M03-T005, FK22-M04-T003, FK22-M05-T002, FK22-M07-T004, FK22-M08-T003, FK22-M09-T003, FK22-M10-T004, FK22-M11-T001, FK22-M12-T001 |
| [ ] [FK22-M14-T002](milestones/M14-release.md#fk22-m14-t002) | Run artifact, UX, accessibility and performance regressions | Foundation | P0 | L | HYBRID | planned | FK22-M14-T001, FK22-M01-T003, FK22-M02-T003 |
| [ ] [FK22-M14-T003](milestones/M14-release.md#fk22-m14-t003) | Review financial boundaries, privacy, security and source rights | Foundation | P0 | M | HYBRID | planned | FK22-M14-T001 |
| [ ] [FK22-M14-T004](milestones/M14-release.md#fk22-m14-t004) | Prepare and verify the actual stable tree without active plans | Foundation | P0 | L | HYBRID | planned | FK22-M14-T002, FK22-M14-T003, FK22-M13-T005, FK22-M02-T005 |
| [ ] [FK22-M14-T005](milestones/M14-release.md#fk22-m14-t005) | Authorize and perform the exact release and website delivery | Foundation | P0 | M | MAINTAINER | planned | FK22-M14-T004 |
| [ ] [FK22-M14-T006](milestones/M14-release.md#fk22-m14-t006) | Verify live delivery and recover material regressions | Foundation | P0 | M | HYBRID | planned | FK22-M14-T005 |
| [ ] [FK22-M14-T007](milestones/M14-release.md#fk22-m14-t007) | Hand off monitoring and post-release comparison | MVP | P1 | S | MAINTAINER | planned | FK22-M14-T006 |

## Task statistics

14 milestones; 78 tasks. Counts are task-record counts, not work hours, financial controls or validated knowledge.

**Tier:** Extended 18, Foundation 20, Future 9, MVP 31.
**Priority:** P0 19, P1 32, P2 17, P3 10.
**Complexity:** XS 0, S 23, M 37, L 14, XL 4.
**Owner:** CODEX 30, MAINTAINER 14, EXTERNAL_SPECIALIST 2, EXTERNAL_SERVICE 0, HYBRID 32.
**Status:** awaiting_human 1, blocked_external 2, deferred 10, done 39, optional 17, planned 9.

Selected release-program tasks: 51 Foundation/MVP. Of these, 47 prepare/verify before publication, two perform release/delivery and live verification (`FK22-M14-T005`, `FK22-M14-T006`), and two are post-delivery follow-up (`FK22-M13-T006`, `FK22-M14-T007`). Extended: 18 non-mandatory tasks (17 optional, one explicitly deferred webmaster task); Future: 9 deferred tasks.
