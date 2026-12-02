# Knowledge Explorer: ownership and selection

The Explorer is a small static reader over explicit, selected relationships. It
does not own financial meaning, evidence curation, publication permission or an
alternative knowledge catalog. Its editable [selection](knowledge-selection.json)
contains identifiers and receipts for existing records, not copied conclusions.
The [adapter](../../tools/learn-knowledge.js) resolves those records at build time.

## Identity and relationship crosswalk

| Identity space / owner | Direction and meaning | Currentness, inference and permission | Explorer boundary |
| --- | --- | --- | --- |
| `CORE-nnn.n`, CoreDoc | A rule's explicit relevant-domain reference points to a specification requirement. | Canonical foundation obligation; clause hashes and explicit source references are checked. A document link does not imply every clause refines every other clause. | One explicit CORE-001.2 → MONEY-ROUNDING-001 reference. |
| Specification requirement IDs, `/spec` | Precise normative obligation; source of financial behavior below CoreDoc. | Current clause fingerprint and registered reader required. No financial semantics derived from evidence or a fixture. | Selected targets only, without rewriting requirement text. |
| Vector IDs, manifest-listed files | A vector's `requirements` member names a requirement it tests. | Published expected observations; no implementation execution or exhaustive correctness follows. Format version is separate from Core version. | One vector → MONEY-ROUNDING-001 edge. Reverse browsing from the requirement preserves this arrow. |
| CE-RULE / CE-FINDING / CE-COMPARISON / CE-REPO / CE-EDITION, Code Evidence | Rule/finding/comparison/edition are different units. Collection curation and published interpretations retain their own identities. | Pinned upstream edition/commit, reading extent, policy differences, limits and execution state remain distinct. Current curation can differ from an accepted historical publication. | One existing published CE-FINDING-0001 → CORE-001.4 binding. It keeps `limits_claim`, `application_policy`, `partial_match` from the saved public selection; it does not substitute the current collection's comparison wording. |
| REV / EVD / MAP, Research | Reviewer finding, supporting evidence and curated requirement mapping are distinct records. Global keys qualify the collection. | Pending financial validation remains pending; selected reading, original authors and source access limits remain separate. No join by title or number coincidence. | Two MAP-0001 bindings already present in the public evidence export, with original authors and limits. |
| LEGACY / LGC, Legacy | Approved original interview and analyst comparison have different identities and permissions. | Publication of an original answer is not approval of a derivative interpretation. Public selection is smaller than the collection. | Assessed read-only; no new Legacy relationship, quotation or paraphrase selected. |
| ER / ER-F, Reviews | Report and scoped finding are distinct; comparisons point from an attributed account to an obligation. | Participant publication, interpretation, translation and specialist validation are separate states. | Assessed read-only; no new Reviews relationship or participant reuse selected. |
| PUB, editorial registry | Directed `related` entry with its original `type`, `basis` and `reason`. | Both endpoints must be approved/public/cleared article records with exact existing receipts. Related reading is editorial discovery, not financial support or independent validation. | PUB-0017 → PUB-0016 and PUB-0018 → PUB-0012, directly from the registry. Applied guides remain distinct from editorial articles. |
| KI-ASSET / KI-REL / KI-EDIT, institutional inventory | Contextual asset, discovery relationship and editorial opportunity. | Confidence/rationale are contextual judgments; inventory approval grants no source publication right. The dated snapshot remains historical. | No KI relationship is publicly projected; the inventory is not a permission catalog. |

`experts/traceability.json` is generated from collection-local ownership. Its
namespace-qualified keys, reviewed/current clause hashes, assessments and inverse
indexes are useful for curation, but are not an automatic public export. The
inspected index contains 431 comparison records; the public evidence export selects
60 sources, 163 bindings and 87 result records. These are different units and
boundaries, not confidence measures or a complete evidence chain. Counts describe
the read-only assessment on 2026-12-01, not a new public metric definition.

## Allowlisted projection

Seven selected links use four existing families: public evidence comparison,
explicit CoreDoc reference, manifest vector mapping and editorial relation. The
adapter joins only exact IDs and owning paths. It checks selected-record hashes,
current target-clause hashes and Core version, and refuses changed records rather
than updating receipts. Every rendered relationship retains original locator,
direction, type, reason, limits and basis. Reverse navigation lists the same edge;
it creates no inverse causal, support or financial claim. Empty directions say
that no relationship is selected.

The saved `learn/related-evidence.json` and `learn/data/portal-content.json` are
the existing publication boundary. Their selected source identity, edition and
limits must agree. Code Evidence's public historical interpretation remains
separate from raw current curation. If the optional raw Code record is present,
its published snapshot must still be current; if absent, the saved public snapshot
remains usable. Missing raw catalogs do not invent missing public records and do
not become a Core verification dependency. A missing selected public source,
binding, requirement or vector fails generation; no link is guessed from a title.

## Human selection and generation

New public eligibility requires exact maintainer acceptance of the seven-link
selection and rendered explanation. `knowledgeFingerprint` binds resolved edges,
source metadata/limits, selected record receipts, Core version and rendered body.
The existing institutional decision log owns the human receipt; selection metadata
references it. Pending/stale approval cannot produce the public Explorer. Preview
generation stays in a temporary directory outside `learn/`, with visible review
labels, no canonical URL and noindex/nofollow.

Once approved, `website:build` owns `knowledge.html`, its search entry and sitemap
membership. Contextual Applied knowledge sections supply discovery without a new
primary menu. The shared breadcrumb places the reader under Research & Evidence.
The existing Search page handles `q` and `collection`; the Explorer adds no script,
backend, filter state, graph library, new font or image. Existing editorial layouts
and assets remain authoritative. The reader is limited to 64 KiB of HTML as a
local regression budget, below the measured existing CoreDoc HTML; shared asset
transfer is compared with the recorded Home baseline, not claimed as field CWV.

Recheck with `website:content:check`, `editorial:check`, `npm run verify` and the
separate Experts/evidence checks. A source change requires impact review and, when
it affects this selected view, a new exact receipt. No source review dates,
independent-validation state, participant permissions or release declarations are
renewed by this workflow. Deployment remains separately authorized.

The publication profile accepts the approved reader's same-window repository
citations only for exact source URLs resolved from the receipt-bound model. It
still checks every referenced file/fragment against the proposed tree; unselected
same-window files, arbitrary external destinations and unsafe new-window links
are rejected. This does not broaden another page's link or interaction profile.
