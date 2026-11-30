# Positioning

**Status:** Accepted by the founder on 2026-11-25 under
[INST-D001](decision-log.md#inst-d001). Non-normative institutional language.

## Identity

> FinKore is an independent, open research and engineering initiative that
> investigates and preserves financial software knowledge and develops explicit,
> verifiable foundations for financial software.

Financial software needs decisions that people can understand and challenge:
how an amount changes, what an approval covers, or which facts must survive a
correction. Useful knowledge about these decisions exists in software,
publications and practitioners' experience. FinKore brings selected evidence
into view, records what it supports and where it falls short, and maintains a
shared technical foundation for a deliberately bounded set of behaviors.

Here, **independent** describes project direction retained by the lead maintainer;
it does not assert financial independence, absence of support, impartiality of
every contributor or independent validation. **Open** refers to public materials
and contribution routes under the existing licensing and governance. It does
not imply a separate legal institution or equal merge authority for all participants.
See [claims INST-C001–INST-C018](evidence-register.md#claim-register).

## Purpose and problem

FinKore exists to make financial software knowledge easier to examine, preserve
and use. Engineers repeatedly encounter familiar questions, yet an answer can
be hidden in implementation details, depend on an unstated policy, or lose its
context when a system or its maintainers change.

Three problems guide the work:

- **Fragmented knowledge:** research, implementation choices and professional
  accounts are difficult to compare without their original conditions.
- **Implicit behavior:** similar labels can conceal different meanings for
  rounding, rejection, approval and preserved history.
- **Weakly bounded claims:** a documented example, a successful check or an
  expert opinion can be mistaken for wider proof than it provides.

These are motivations supported by the collected accounts and project design,
not a measured estimate of industry waste or proof that every team reinvents
the same rules. FinKore's impact on cost, defects or adoption has not been
established by this repository investigation.

## Distinctive approach and outputs

FinKore combines four existing evidence collections with a specification-first
technical contract. Its useful distinction is the traceable relationship and
explicit boundary between those kinds of work; no claim of being the only
initiative using this approach is made.

| Work | Existing outputs | Value a reader can obtain |
| --- | --- | --- |
| Investigate implementations | Commit-pinned [Code Evidence](../../experts/code-evidence/README.md), observations, counterpoints and bounded evaluation summaries. | Compare a financial policy with an observed software choice and its limits. |
| Read and question publications | [Research catalog](../../experts/research/README.md), reading extents, attributed evidence and critical considerations. | Find an argument, distinguish it from reviewer inference and pursue an open question. |
| Preserve professional experience | [Legacy interviews](../../experts/legacy/README.md), with attribution, approval status and confidentiality limits. | Learn what experienced engineers considered consequential without adopting a specification. |
| Consult specialists | [Reviews](../../experts/reviews/README.md), complete accounts and scoped comparisons. | Understand how operational experience informs financial-control questions. |
| Formalize selected behavior | [CoreDoc](../coreDoc/core-doc.md), [specifications](../../spec/README.md), [acceptance cases](../../conformance/README.md) and [machine-client semantics](../../agentic/README.md). | Review explicit obligations or implement and evaluate a selected domain in a consumer-owned system. |
| Check published artifacts | [Repository maintenance tools](../tools/README.md). | Check structure, references, consistency and other documented artifact properties. |

Research and preserved history have independent value. An investigation can end
with a counterexample, a contextual lesson or an unresolved question. No source
frequency, interview, publication or generated index automatically accepts a rule.

## Who can benefit

Readers include financial professionals, auditors, accountants, researchers,
legacy engineers, developers and technical leaders. Some will use the evidence
to discuss a problem. Others will use the Core to implement or review behavior.
AI-assisted teams can use the same explicit foundations, with executable
integration and authorization supplied by their own applications. Contributors
can improve knowledge without writing code. The [audience matrix](audiences.md)
connects each route to content available today.

## Boundaries

The initiative produces knowledge and a financial contract; it does not operate
a bank, payments service, hosted agent service or maintained financial library.
It does not provide an accreditation, financial certification or regulatory
compliance assurance. Consumer implementations, execution tools and production
decisions remain consumer-owned. Historical repository implementations are
historical work, not a current reference implementation offering.

The Core remains language-independent and specification-first. Its current
domains are Money, Workflow, Audit, Approvals and Financial Entities. Evidence
may discuss a broader subject without adding it to the Core. Concrete ledger
posting, tax, FX sourcing, reconciliation and settlement remain among the
[deferred topics](../../spec/README.md#scope-discipline-non-normative).

Network participation is available through existing contribution and discussion
routes. Regular Club events, open Contests and Angel grants are not current
offerings. Institutional breadth does not establish program operations, adoption,
partnership terms or specialist endorsement.

## Institutional narrative

Financial software carries knowledge accumulated through years of engineering
and operational work. Some of it is documented in publications. Some is visible
in the choices made by software. Some survives in the recollections of the people
who maintained systems when something unexpected happened.

That knowledge is uneven and contextual. A successful approach in one system
may depend on policies another system does not share. An experienced engineer's
warning may expose a question without supplying a universal answer. Changing
technology can make those distinctions harder to recover.

FinKore began with recurring financial behaviors and a language-independent
specification. Its history includes maintained implementations and a runner,
then a deliberate return to a contract and maintenance-tool repository. Research,
interviews, code investigation and specialist accounts have since added ways to
challenge and explain that foundation. This is a recorded evolution, not a
claim that the initiative began as a research institution.

Today FinKore preserves selected sources, compares their claims and records
limits alongside findings. When a finding warrants a financial-contract change,
maintainer evaluation and the existing governance process determine what enters
CoreDoc and the specifications. Portable acceptance cases make selected outcomes
concrete; the Agentic Contract describes canonical operations for machine clients.
Consumers supply implementation and execution.

The long-term aim is to help future teams inherit useful questions and explicit
foundations instead of losing the context behind them. Readers can participate
by preserving a story, challenging an interpretation, clarifying a rule or
reporting a bounded implementation observation. That contribution remains useful
even when it never becomes a Core requirement.

Historical sources and communication issues are recorded in the
[evidence register](evidence-register.md). This narrative and the broader identity
were accepted within the [Milestone 01 approval scope](decision-log.md#approval-record).
