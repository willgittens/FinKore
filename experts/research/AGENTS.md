# Research memory

Research catalogs are non-normative. Preserve the repository's specification-first
boundaries and the responsible skill's evidence/quotation requirements.

For imported research, the unified catalog and verified snapshots are authoritative.
Original manifest/session directories are optional staging inputs, never prerequisites
for reading, reviewing, or verifying unified research. Resolve an already imported
session through `allSessions.json` and `source.snapshot` references. The active
publication and reading indexes follow current evidence and the open research
questions in `allFindings.md`. `source.path` is a historical label, not a live file
dependency. Do not ask the user to restore original directories or recreate them
to satisfy a skill's earlier manifest-oriented discovery instructions.

Begin with a specific financial engineering question. Prefer extending an existing
consideration when a source adds support, a limitation or a counterexample.
Before selecting publications for a new research batch:

1. Use the existing catalog. Run the consolidator with `--check` when freshness
   matters to a reuse decision. Consult [the maintenance guide](README.md) for formats.
2. Consult `experts/research/allSeen.json` using stable publication identifiers, or use
   the tool's `--lookup` option. Compare the previous session intent, source
   edition, reading notes, findings and review limitations with the new task.
3. Reuse documented initial triage for compatible intent/version. Keep the new
   session occurrence and its query context in the catalog. Do not spend a fresh reading slot
   repeating the same initial analysis unless the user requests it or a concrete
   unresolved question warrants revisiting it. Record reuse in the session notebook
   with the original session/publication/finding references and the actual extent
   read now; never imply that reusing notes is a new source reading.
4. An inaccessible source is an attempted source, not a read paper. Metadata,
   abstracts, partial reading, downloaded files and full reading remain distinct.
   Preserve follow-up work; a new topic or version can justify re-analysis.
   Recheck FinKore mappings when the contract changes, even if source reading is reused.
5. Check `identity_conflicts` before suppressing duplicates. Equal titles or
   different editions do not establish identical studies. Never copy findings
   between versions without checking their applicability.

Import new inputs with the consolidator. Use `--unify-links` in the same run
when the review links to staging files. It retargets those links to verified
snapshots and preserves conclusions and exact quotations. Use `--check` before
discarding staging files. Git
history preserves earlier committed reviews. The consolidator indexes the current
Markdown without taking report snapshots. New observations for imported research
can be supplied in a new staging session with stable publication IDs; retain the
previous origin references. Do not edit immutable snapshots or hand-edit JSON views.
The active workflow reads publications on the web; local PDF
downloading is retired. Preserve already imported historical download records
in the catalog without treating them as source reading.

Preserve `catalog/state.json`, the snapshots that support retained evidence and
reading provenance, and stable identifiers. Do not hand-edit generated JSON,
erase historical observations, reinterpret `pending_validation`
as acceptance, or treat `skip_initial_triage_for_same_intent` as permission to skip
all deeper research. Unknown parser formats require a warning and manual review,
not a fabricated completion status. If publication/review inputs are updated
outside the known format, preserve them and update/test the parser before relying
on automatic skip decisions.

This directory's tooling is optional research maintenance, not a financial
implementation or a repository conformance runner. Do not make normative checks
or published contract documents depend on these catalogs.

## Research-to-contract comparisons

After updating the unified catalog, `npm run experts:build` refreshes local
research traceability and the shared index. For a local-only build use
`python3 experts/research/tools/build_traceability.py`.
Only `traceability.json`'s `curation` section is editable research curation;
its `resolved` section and Markdown report are generated. Curate individual
claims and exact requirement IDs with explanations and scope limits. Preserve
MUST/SHOULD/MAY distinctions, pending/negative findings, evidence identifiers,
and the source's actual reading extent. A citation or matching term alone is not
a semantic relationship. `--check` detects changes without approving them.

The builder may queue new reviews but must not approve them automatically.
Re-evaluate the source/target relationship before explicitly updating reviewed
fingerprints. Keep source support, contract coverage, editorial readiness and
normative acceptance separate. Do not duplicate source quotations or claim that
an unexecuted vector proves an implementation correct. Only registry-listed
operations are canonical Agentic operations. Leave CoreDoc, `/spec`,
`/conformance`, `/agentic`, and `learn/` unchanged during this research stage.
