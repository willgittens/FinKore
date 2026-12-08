# Financial software responsibilities

This non-normative view helps engineers decide which questions belong to a
financial contract and which require evidence about their own system. It uses
FinKore Core 2.1.0 and adds no named architecture pattern, runtime layer or
production interface. The sources remain [CoreDoc](../../coreDoc/core-doc.md),
[specification](../../../spec/README.md), [conformance](../../../conformance/README.md)
and [Agentic](../../../agentic/README.md), in that order.

## A responsibility view, not a deployment blueprint

```text
CoreDoc -> Specification -> Conformance artifacts
                    \----> Agentic semantics
                              |
                    Consumer-owned integration
                              |
          Application, persistence and external systems
```

The diagram separates published meaning and acceptance artifacts from the
consumer's implementation and integrations. Its arrows describe use of artifacts;
they do not require a repository runner, server, transport or adapter API.
The consumer supplies execution, observations, comparison and reporting.

## Boundary matrix

| Responsibility | Defined financial obligation | Consumer decision or explicit limit |
| --- | --- | --- |
| Money | [Arithmetic](../../../spec/money/arithmetic.md), [rounding](../../../spec/money/rounding.md) and [allocation](../../../spec/money/allocation.md) define exact behavior and explicit precision policy. | Business rounding boundaries, storage, interfaces and wider accounting policy remain consumer-owned. |
| Workflow state | [Conflicts](../../../spec/workflow/conflicts.md) and governing definitions specify supplied preconditions and rejected transitions. | Storage locks, isolation, distributed coordination and retries are not chosen by the contract. |
| Audit history | [Append-only history](../../../spec/audit/append-only.md), [relationships](../../../spec/audit/relationships.md) and [redaction](../../../spec/audit/redaction.md) preserve bounded logical evidence. | Capture completeness, durable storage, security, retention policy and cryptographic assurance need their own system evidence. |
| Approvals | [Current effectiveness](../../../spec/approvals/validity.md) follows declared facts, context and preserved decision/lifecycle history. | Approval is distinct from authorization; application permissions and participant workflows remain external. |
| Entity identity | [Revisions](../../../spec/entities/revisions.md) distinguish stable identity, business revision and conflict-version token. | A database row number, timestamp or storage counter is not silently substituted for those meanings. No global identity registry is supplied. |
| Persistence and transactions | The owning specification defines the observable unchanged state for a rejected operation. | The consumer decides how its persistence/integration design preserves that boundary. No cross-system transaction guarantee follows. |
| Integrations | Current operation semantics and [consumer guidance](../../../conformance/consumer-guide.md) describe what must remain observable. | Bindings, transports, dispatch, normalization, comparison and reporting are consumer-owned; no installable FinKore financial package is maintained here. |
| Authorization and AI | [Agentic safety](../../../agentic/safety.md) preserves ordinary domain preconditions and errors. | No agent override, universal human-confirmation policy or general execution authorization is supplied. |
| Retries and concurrency | Supplied Workflow/Entity conflict preconditions retain their specified meaning. | Conflict detection does not define transport deduplication, retry policy or generic idempotency. See the [operation registry](../../../agentic/operations.md). |

## A rejected request and the evidence boundary

```text
Consumer captures explicit request, context and prior observation
                              |
                 Evaluate applicable contract boundary
                      /                     \
                  success                 rejection
                     |                        |
           Observe specified result   Observe portable error
                                      and required unchanged state
                      \                     /
                Consumer compares applicable expectations
                and reports selection, outcome and limitations
```

The diagram describes evaluation and evidence collection, not an execution
protocol. A consumer maps it to its native implementation. The unchanged
observations are those required by the owning operation; this diagram does
not add a universal state envelope, transaction mechanism or reporting schema.

For example, the Audit relationship case with an unknown target expects both
an error and unchanged supplied history. An integration that keeps the error
but modifies that history has not preserved that observation. Inspect
[AUDIT-RELATIONSHIP-012](../../../spec/audit/relationships.md) and the actual
[case](../../../conformance/audit/relationships.json), rather than choosing an
implementation technique from this drawing.

## Optional ways to organize consumer code

A team may place orchestration in application services and financial concepts
in domain code, or use another structure that preserves observable obligations.
Domain-driven design, repository abstractions and integration mechanisms are
optional design vocabulary here. This chapter does not define or endorse a
particular framework, aggregate model, database or architecture pattern.

If the team needs a business change and its audit evidence to survive together,
it must describe and evaluate that system boundary. The contract does not
silently provide atomic persistence across independent stores or services.
Concrete ledger posting, settlement, tax and correction accounting effects
remain [deferred](../../coreDoc/core-doc.md#scope-and-deferred-topics).

## Evaluating the resulting claim

Use the [implementation guide](../../implementation-guide.md) for existing
worked reading paths. An inspectable conformance account identifies the Core
version, applicable cases, implementation/environment, observed results and
limits, as described in the [consumer guide](../../../conformance/consumer-guide.md#making-a-conformance-claim).
An implementation can satisfy selected monetary expectations while another
part of its authorization, storage or business process is defective.

Technical integrity is not regulatory compliance or whole-system correctness.
This responsibility map supplies neither a certification nor an independent
assessment. No financial operation was executed for this chapter. The
diagrams are explanatory; concrete implementations and their operational
evidence belong to their consumers.
