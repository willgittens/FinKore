# Knowledge relationships and unresolved questions

## Relationship semantics

[inventory.json](inventory.json) contains the 16 selected edges, their endpoints,
precise rationale, canonical source references and limitations. This document
explains the map; it does not curate financial traceability in an Experts index.

| Type | Meaning in this inventory |
| --- | --- |
| Supports | A scoped source/rationale is already documented as supporting the identified obligation or its explanation. Not independent implementation validation. |
| Questions | Raises a bounded issue or comparison axis. Does not establish a defect in Core or accept an alternative policy. |
| Contextualizes / Illustrates | Supplies relevant conditions or an example while preserving different mechanisms and source strengths. |
| Motivates | Suggests a research question; does not answer or formalize it. |
| Provides historical context | Connects attributed professional/history material with a present engineering question. |
| Provides implementation evidence | Identifies an observed implementation path; applicability to the target needs its own review. |
| Provides professional perspective | An account helps explain a control problem without independently validating its contract. |
| Formalizes | Existing technical artifacts describe the same scope under the owning specification. The inventory creates no new formal obligation. |

Confidence is independent of type: **Existing explicitly documented relationship**
points to local curation; **Directly supported relationship** is supported by
the inspected owning documents; **Analyst-inferred relationship** is a new
contextual interpretation; **Candidate relationship requiring review** is a
question. All edges have `normative_effect: none`.

## Selected edge register

| ID | Asset connection | Type / confidence | Existing source or rationale / limit |
| --- | --- | --- | --- |
| KI-REL-0001 | 0006 → 0001: research scale → explicit rounding | Supports / existing. | MAP-0001; supports explicit policy, not a global currency quantum. |
| KI-REL-0002 | 0010 → 0006: overflow account → precision discussion | Historical context / existing. | LGC-0001 links MAP-0001; not independent numerical corroboration. |
| KI-REL-0003 | 0011 → 0008: batch facts → snapshot freshness | Contextualizes / existing. | LGC-0007 links MAP-0035; retains source-specific conditions. |
| KI-REL-0004 | 0002 → 0001: residual allocation → explicit choices | Questions / inferred. | A useful editorial theme across different operations, not a new requirement link. |
| KI-REL-0005 | 0003 → 0006: precision pipeline → research scale | Contextualizes / inferred. | CE-FINDING-0082 and REV-0001 have comparable concerns; no independent validation inferred. |
| KI-REL-0006 | 0004 → 0010: codec narrowing → reported overflow | Illustrates / inferred. | Different mechanisms; no claim that the interview verifies the codec. |
| KI-REL-0007 | 0013 → 0015: operational completion → guard context | Professional perspective / inferred. | ER-0001-F01 supports state rationale, not a new guard-dependency binding. |
| KI-REL-0008 | 0014 → 0016: specialist approval account → validity | Supports / existing. | ER-0001-F07 binds CORE-004.1/004.3; it does not demonstrate revalidation between approval and execution. |
| KI-REL-0009 | 0018 → 0017: evolution → preserved/redacted history | Contextualizes / directly supported. | Owning specifications require different Audit evidence; no common new API or ledger effect. |
| KI-REL-0010 | 0019 → 0020: Agentic semantics → acceptance cases | Formalizes / directly supported. | Both derive from `/spec`; local fixture labels are not promoted to canonical operations. |
| KI-REL-0011 | 0007 → 0021: negative hypothesis → evidence method | Illustrates / directly supported. | REV-0011 retains a negative conflict disposition and limits. |
| KI-REL-0012 | 0009 → 0020: finite evidence → acceptance scope | Contextualizes / existing. | MAP-0025 states the methodological distinction; no new benchmark obligation. |
| KI-REL-0013 | 0011 → 0026: batch retry → replay identity | Motivates / candidate. | LGC-0006 suggests a question; effect and request identities need substantive comparison. |
| KI-REL-0014 | 0026 → 0027: code candidate → public dialogue | Implementation evidence / candidate. | Match the exact edition, path and chronology before claiming the same evaluated profile. |
| KI-REL-0015 | 0012 → 0019: modernization → machine-client evaluation | Historical context / existing. | LGC-0010 provides a contextual link, not a mandated AI review regime. |
| KI-REL-0016 | 0024 → 0022: accepted identity → scope history | Historical context / directly supported. | Institutional acceptance preserves the contract/consumer boundary established in history. |

Bare four-digit numbers in this table abbreviate `KI-ASSET-` IDs in the
[selected-assets view](assets.md). Full IDs and paths are in inventory.json.
There are six existing, four directly supported, four inferred and two candidate
edges. These are selected discovery edges, not the 278 canonical navigation
bindings or a total of all possible intellectual relationships.

## Contradictions, alternatives and unresolved relationships

| Question ID | Evidence / distinction | What remains unresolved | Next work |
| --- | --- | --- | --- |
| KI-OPEN-0001 | CE-FINDING-0001 and Core allocation use different recipient priorities. | Policy difference is established in the record; universal economic superiority is not. | Milestone 03 reviews interpretation/applicability; Milestone 08 preserves the alternative-policy framing. |
| KI-OPEN-0002 | CE-FINDING-0082 distinguishes fixed intermediate scale from later rounding. | Exact native profile, resource limits and injected calculators matter. A selected mismatch is not whole-project judgment. | Milestone 03 rechecks original edition and bounded result before expanded claims. |
| KI-OPEN-0003 | CE-FINDING-0085 describes a helper branch, without execution. | Does an accepted public operation actually reach that helper with those fractional inputs? | Milestone 03, source-aware technical review; no new runtime test run here. |
| KI-OPEN-0004 | REV-0011's original conflict claim is `not_supported`. | Source lifecycle state and DOI/context do not substantiate a destructive-history accusation. | Preserve the rejected hypothesis. New source claims need Milestone 03 investigation; do not reopen it merely for publicity. |
| KI-OPEN-0005 | LGC-0007 / MAP-0035 and WORKFLOW-GUARD-004 expose context/freshness boundaries. | No shared universal age bound or portable external-dependency declaration is established. | Milestone 03 contextual review; any financial proposal follows ordinary specification governance. |
| KI-OPEN-0006 | CE-FINDING-0052, batch recollection and public idempotency discussion use related terms. | Request representation, key lifetime, financial effect, retention and overlap are not interchangeable. | Candidate KI-REL-0013/0014 requires review. This behavior is not currently defined by FinKore Core. |
| KI-OPEN-0007 | ER-0001-F07 describes approved content; answer 16 discusses already processed entries. | The account does not demonstrate control of fact changes between approval and execution. | Credit rationale support only; further specialist questions belong to Milestone 03, not automatic normative acceptance. |
| KI-OPEN-0008 | Existing reader publication coexists with `publication_status: not_recorded` in specialist comparisons. | The scope/record of authorization for a new channel is not supplied by repository availability. | Milestone 08 verifies actual permission/selection before reuse. |
| KI-OPEN-0009 | REV-0025's older case count, catalog versions and Agentic error-reference count differ from present totals. | Units and historical baselines must be kept explicit. | Milestone 05 uses the metric register and source definitions; do not rewrite historical source conclusions. |

Different assumptions and scopes are not automatically contradictions. A
negative finding, alternative policy and suspected defect retain their separate
qualifications. No open item is resolved by this inventory or converted to a
requirement, error code or implementation expectation.

## Knowledge map

```mermaid
flowchart TB
    S[Publications, pinned code, approved accounts and scoped consultations]
    C[Canonical collection records with source-specific statuses]
    N[Shared navigation: comparisons and bounded bindings]
    D[Discovery assets: audiences, context, limitations and editorial briefs]
    K[Knowledge useful directly to readers]
    Q[Open questions, alternative policies and rejected hypotheses]
    G[Existing maintainer governance and compatibility review]
    P[CoreDoc and precise specifications]
    V[Manifest cases and traceability]
    A[Agentic semantics]
    U[Consumer-owned implementation and evaluation]
    S --> C --> N
    C --> D
    N --> D
    D --> K
    D --> Q
    Q -. optional proposal .-> G
    G --> P
    P --> V
    P --> A
    V --> U
    A --> U
    U -. bounded feedback .-> C
    K -. questions and contributions .-> Q
    D -. separate editorial review and permission .-> E[Future communication]
```

The discovery layer does not sit above Core authority. Many knowledge paths end
with a useful account, counterpoint or unanswered question rather than Core
formalization. Feedback is a route, not evidence of production adoption.
