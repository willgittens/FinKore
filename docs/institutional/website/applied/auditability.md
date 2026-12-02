# Financial software auditability

An operational log can help explain why a process failed. Reviewing a financial
change also requires an account of the affected subject, the recorded occurrence,
the responsible actor when known, and the history that remains after later actions.
Those questions overlap, but one stream of log messages does not answer them all.

This guide helps developers, architects and IT auditors locate the obligations
FinKore Core 2.1.0 actually defines and the decisions an application still owns.
It is a non-normative reading path, not an audit opinion or a complete system design.

## Direct answer

Start with the meaning of the recorded event and the history it belongs to.
Preserve committed logical events, make later relationships explicit, and inspect
what remains unchanged when an operation is rejected. Then evaluate how the
consumer's implementation preserves those obligations across its storage and
integration boundaries. A contract and portable cases make selected expectations
inspectable; they do not supply that implementation or establish audit assurance.

The foundation is [CoreDoc](../../../coreDoc/core-doc.md), refined by the current
[Audit specification](../../../../spec/audit/README.md). Keep the source order
visible when an engineering illustration and a requirement appear together.

## Assumptions and one bounded scenario

Assume a consumer already has a committed logical event with identity `evt-1042`.
Another request submits that same identity. The published
`audit.event.duplicate-identity-001` case expects
`FINKORE_AUDIT_DUPLICATE_EVENT` and the existing logical history unchanged.
This follows AUDIT-APPEND-003 in
[append-only history](../../../../spec/audit/append-only.md) and the
[published case](../../../../conformance/audit/history.json).

That is a portable expected observation, not an execution performed for this
guide. It rejects duplicate identity; it does not define a transport idempotency
key, a retry protocol or recovery after an unknown network outcome.

A later occurrence can refer to an earlier one through a declared relationship.
The [relationship specification](../../../../spec/audit/relationships.md)
defines `CORRECTS`, `REVERSES`, `VOIDS` and `SUPERSEDES`, validates the target,
and preserves committed relationship content. An unknown target cannot silently
become a valid link. The case `audit.relationship.unknown-target-001` in
[relationship vectors](../../../../conformance/audit/relationships.json)
expects rejection without a changed history. These relationship labels do not
define concrete accounting postings or financial correction effects.

## What to inspect

| Review question | Current authority | Boundary |
| --- | --- | --- |
| What occurrence was recorded, for which subject and instant? | AUDIT-EVENT-001, AUDIT-EVENT-004 and AUDIT-EVENT-005 in [Audit Events](../../../../spec/audit/events.md). | The domain supplies the event meaning; an event is not required to reconstruct domain state. |
| Who is attributable? | AUDIT-EVENT-002 and [Audit Actors](../../../../spec/audit/actors.md). | A known actor is identified; an unknown actor is not invented. Identity is not authorization. |
| Can committed history be overwritten? | AUDIT-APPEND-001 in [append-only history](../../../../spec/audit/append-only.md). | Logical preservation does not select a database or supply cryptographic tamper evidence. |
| How is a later action related to an earlier one? | AUDIT-RELATIONSHIP-001 through AUDIT-RELATIONSHIP-014 in [Audit Relationships](../../../../spec/audit/relationships.md). | Explicit relationships do not create distributed total ordering or accounting effects. |
| Can protected content be concealed without erasing its history? | [Audit Redaction](../../../../spec/audit/redaction.md). | Policy authority, retained identity and redaction evidence matter; access-time masking is distinct from changing a committed source. |
| What remains after a rejected request? | AUDIT-RELATIONSHIP-012 and [Audit Errors](../../../../spec/audit/errors.md). | Check the applicable unchanged observations as well as the portable error. |

## Failure modes worth making visible

Replacing a committed event with a corrected description loses the distinction
between the original occurrence and a later account of it. Recording a
relationship without validating its target can create an apparently coherent
history whose stated connection never existed. Treating arbitrary retrieval
order as domain order can add a meaning not present in the recorded evidence.
The specifications above define the bounded obligations; the consumer's selected
cases should make their corresponding defects observable.

The opposite overclaim is also a failure: preserving a logical list does not
demonstrate storage durability, authenticated actors, complete event capture,
or regulatory compliance. Those require evidence about the real system and its
operating context. A successful repository metadata check does not supply it.

## Consumer responsibilities

The consumer chooses persistence, transaction boundaries, access controls,
collection policy, sensitive-data handling and integration behavior. If a business
change and its audit evidence must survive together, the consumer needs an
explicit design and recovery account for that requirement. This guide does not
prescribe a database transaction, outbox, broker, event-sourcing architecture or
universal delivery guarantee.

Use the [responsibility view](../responsibilities.md) to separate contract
semantics from those implementation choices. Workflow conflict checks and
approval effectiveness are separate domain boundaries; an audit record does not
make an otherwise invalid or unauthorized action acceptable.

## Evidence and evaluation

Discover cases through the [conformance manifest](../../../../conformance/manifest.json).
The consumer owns request dispatch, native execution, normalized observations,
comparison and reporting. Retain the selected Core version, applicable cases,
implementation revision and limitations when making a claim; follow the
[consumer guide](../../../../conformance/consumer-guide.md).

The [open question about inspectable conformance claims](../../../../learn/article-inspectable-conformance-claim.html)
is complementary editorial reading. It does not certify this guide or the
consumer's system. No external implementation was executed for this page.

## A source-aware reading prompt

Using FinKore Core 2.1.0, locate the Audit requirements relevant to a committed
event, a later relationship and a rejected append. Cite their exact source files
and IDs. Separate what the contract requires from what the consumer must design,
and state which evidence would be needed to evaluate a real implementation.

The [existing prompt library](../../../../learn/index.html#prompt-library) offers
general entry prompts. A model's answer is reading assistance, not authority to
execute a financial operation, publish private data or claim conformance.

## Limits and attribution

This overview uses FinKore's published contract and acceptance artifacts. It
adds an editorial route through them, not a financial requirement, participant
statement or independently validated finding. It defines no ledger posting,
tax, settlement, retention law, storage schema or distributed audit ordering.
No interview or specialist quotation is reused. Original contract contributors
retain their attribution; AI assisted preparation and internal source checks.

For a real audit or consequential financial interpretation, identify the actual
system, evidence, competent reviewer and applicable scope. This page cannot
replace that review.
