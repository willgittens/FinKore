<p align="center">
  <img src="./learn/img/Finkore.png#gh-light-mode-only" alt="FinKore" width="280" />
  <img src="./learn/img/Finkore_White.png#gh-dark-mode-only" alt="FinKore" width="280" />
</p>

# FinKore

**Understanding financial software. Building better foundations.**

Who receives the remaining cent? What exactly did a manager approve? Which
business rules must survive a system replacement? Financial software carries
decisions whose meaning can outlast the technology that implements them.

FinKore is an independent, open research and engineering initiative that
investigates and preserves financial software knowledge and develops explicit,
verifiable foundations for financial software. It connects implementation studies,
publications and professional experience with a language-independent financial contract.

You can explore an interview, question a finding or examine a financial principle
without implementing anything.

[Explore the knowledge](#explore-the-knowledge) ·
[Where FinKore fits](#where-finkore-fits) ·
[Read selected discoveries](#selected-discoveries) ·
[Use the Core](#the-finkore-core) ·
[Participate](#contributing)

## Why FinKore exists

Useful financial knowledge is spread across code, publications and people. A
calculation can hide a rounding policy; an operational workaround can preserve a
constraint that later engineers no longer recognize. Making that knowledge
accessible gives others something concrete to examine, challenge and build upon.

FinKore connects three complementary areas:

- **[Experts](./experts/README.md)** investigates implementations and publications,
  preserves engineering experience and relates specialist perspectives to financial
  software questions.
- **[Core](#the-finkore-core)** makes selected financial behavior explicit through
  principles, specifications and portable acceptance cases.
- **[Network](./CONTRIBUTING.md#contribute-knowledge)** connects participation through
  existing discussions and contributions. Contest and grant ideas remain planned;
  no contest is open and no grant funding or applications are available.

Findings can have educational or historical value even when they never become a
requirement.

## Explore the knowledge

**[Code Evidence](./experts/code-evidence/README.md)** asks what real software
chooses: how amounts are represented, where rounding happens and how failure is
handled. Commit-pinned observations expose alternative policies and open questions,
with scoped execution summaries where available.

**[Academic Research](./experts/research/README.md)** connects financial software
questions to attributed source readings and critical considerations. Discovery,
abstract reading and investigation of the text remain distinct; limitations and
rejected interpretations are retained.

**[Legacy Archive](./experts/legacy/README.md)** preserves approved interviews with
people who built and maintained financial systems. Elaine Richardson and Otilia
Borges describe mainframes, unexpected failures, modernization and the business
meaning behind old code.

**[Expert Reviews](./experts/reviews/README.md)** explores financial controls through
bounded specialist accounts. Vandeir Silva's banking-operations report connects
reconciliation and accounting adjustments to identity, approval and preserved evidence.

<!-- BEGIN GENERATED FINKORE METRICS -->
Source snapshot `3b458aaa433e` (content fingerprint; no financial execution).

**38 / 115 (33.04%)** [completed scoped readings among registered editions](docs/institutional/metrics/metric-definitions.md#code-scoped-reading-ratio) · **403** [recorded implementation observations](docs/institutional/metrics/metric-definitions.md#code-observations) · **38** [current critical research considerations](docs/institutional/metrics/metric-definitions.md#research-current-considerations) · **2** [approved public interviews](docs/institutional/metrics/metric-definitions.md#legacy-interviews) · **447** [specification requirements](docs/institutional/metrics/metric-definitions.md#spec-requirements) · **1,874** [published portable acceptance vectors](docs/institutional/metrics/metric-definitions.md#conformance-vectors).

[Definitions and interpretation](docs/institutional/metrics/README.md) · [Public data](learn/data/metrics.json).
These units are separate: recorded activity and published cases do not establish
independence, financial correctness, completed audits or implementation conformance.
<!-- END GENERATED FINKORE METRICS -->

The [knowledge inventory](./docs/institutional/knowledge-inventory/README.md)
provides an accepted discovery map; its relationships retain their stated evidence limits.

## Selected discoveries

**Who receives the remaining cent?**
[The MoneyPHP allocation observation](./experts/code-evidence/traceability.md#ce-finding-0001)
separates conserving an amount from choosing the recipient of its residual.
The inspected edition prioritizes fractional loss; Core defines a different order.
This is an alternative-policy comparison, not a verdict on the whole library.

**Does “edit” mean rewriting history?**
[Research consideration REV-0011](./experts/research/allFindings.md#rev-0011)
rejects an initially suspected conflict: without knowing whether a record is draft
or committed, editing does not demonstrate destruction of history. The source
context remains incomplete. A narrower conclusion is useful knowledge too.

**What must survive a modernization?**
[Otilia Borges's interview](./experts/legacy/interviews/002-otilia-borges.md)
explores preserving business behavior beyond a change of language or platform.
It is an attributed professional account, not independent verification of a
particular migration.

**What was actually approved?**
[Vandeir Silva's approval account](./experts/reviews/reports/001-vandeir-silva.md#er-0001-f07)
describes financial content presented to management. It supports a question about
the subject of a decision; it does not demonstrate revalidation after facts change.

## How FinKore investigates

Existing collections retain source identities, investigation scope, observations,
interpretations and review limitations. Sources are compared in context; repeated
behavior is not automatically correct, and several citations can share one origin.
AI assists parts of the work; an AI review is not independent financial validation.

The [research methodology](./docs/institutional/research-methodology/README.md)
documents current practices and the **accepted common lifecycle** (methodology 0.1.0).
It connects discovery, investigation, evidence assessment,
comparison and review, with correction and reopening when new evidence appears.
The [five practical demonstrations](./docs/institutional/research-methodology/cases.md)
show useful conclusions and unresolved gaps.

Normative proposals follow the existing specification-first contribution process.
Source review, financial acceptance and permission to publish are separate decisions.

<a id="what-do-you-actually-get"></a>
<a id="what-the-core-covers"></a>
<a id="from-financial-principle-to-implementation"></a>

## The FinKore Core

**CRUD is easy. Financial CRUD isn't.** Core addresses amounts, controlled changes,
history, decisions and identity. The current baseline is
**FinKore Core 2.1.0 stable**. Its financial behavior
is unchanged from the published `2.0.5` tag. See [status](./spec/README.md#status) and
[release notes](./docs/releases/README.md). Research collections have their own
records and format versions.

| Domain | Start with the question |
| --- | --- |
| [Money](./spec/money/README.md) | How do amounts retain currency and exact value through calculation? |
| [Workflow](./spec/workflow/README.md) | Which lifecycle changes are permitted, and what survives rejection? |
| [Audit](./spec/audit/README.md) | What happened, who acted and how is history preserved? |
| [Approvals](./spec/approvals/README.md) | What was approved, and does that decision still apply? |
| [Financial Entities](./spec/entities/README.md) | How does a subject retain identity through valid changes and revisions? |

[CoreDoc](./docs/coreDoc/core-doc.md) states foundation-level obligations.
[Specifications](./spec/README.md) define precise requirements, invariants and
portable errors; [MUST, SHOULD and MAY](./spec/conventions.md#normative-language)
distinguish obligations, recommendations and permissions.
[Conformance artifacts](./conformance/README.md) supply portable inputs and expected
observations, discovered through the [manifest](./conformance/manifest.json).
[Traceability](./conformance/traceability.md) records coverage and limits.
The [Agentic Contract](./agentic/README.md) describes canonical operations for
machine clients, including their preconditions, effects and safety boundaries.

Consumers choose their language, API, architecture and business policies, and own
implementation, invocation, observation, comparison and reporting. The repository
maintains the contract and artifact-validation tools; it supplies no maintained
financial implementation, runner, installable financial package or hosted service.

### Concrete example: rounding a monetary amount

[CORE-001.2](./docs/coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding)
requires a declared rule when reducing precision. The
[rounding specification](./spec/money/rounding.md) makes scale and mode explicit.
Two [published vectors](./conformance/money/rounding.json) round `10.005 EUR` to
scale 2: `HALF_UP` expects `10.01 EUR`; `HALF_EVEN` expects `10.00 EUR`.
Each also expects the original operand unchanged. These are defined observations,
not execution results. The [walkthrough](./docs/where-to-start.md#walk-through-one-rounding-case)
provides exact case IDs and consumer evaluation steps.

Later evidence supplies context for this obligation; a complete historical chain
from originating research to acceptance was not located. The
[methodology case](./docs/institutional/research-methodology/cases.md#case-d-knowledge-and-verifiable-behavior)
preserves that distinction.

<a id="your-product-may-be-unique-your-financial-rules-dont-have-to-be"></a>

## Where FinKore fits

Use FinKore as a **Financial Domain Contract Layer** when defining the observable
financial behavior your application needs to preserve. Its **Financial Domain
Knowledge Layer** also connects that contract with contextual evidence, alternatives
and limitations. These are two conceptual perspectives on the same work.

No installation is needed to consult the sources, and no FinKore runtime component
is required. Your team chooses its language, frameworks, decimal and financial
libraries, databases and integrations, implements the selected behavior, and
supplies verification evidence. The reference can guide a new or existing
application alongside its chosen services or ledger; ledger posting and other
deferred behavior remain outside Core.
Coding agents can consult the same authoritative sources before proposing code,
with consumer-owned review, authorization and verification.

Read the [architectural guide](./docs/institutional/architectural-positioning.md)
for adoption modes, responsibility diagrams, illustrative stacks and scope limits,
or [explore the architecture on the website](https://finkore.dev/architecture.html).
The examples are illustrative, without compatibility, certification or adoption claims.

## Experimenting with AI-assisted financial engineering

The repository-local **Money rounding review Skill prototype** helps an agent
locate pinned financial requirements, select relevant acceptance cases and
prepare a source-grounded engineering review of a proposed rounding change.
It is a script-free, read-only review workflow limited to Money rounding.

[Try the local pilot](./docs/institutional/knowledge-interface-pilot.md#use-the-local-pilot) ·
[Inspect the Skill instructions](./.agents/skills/finkore-money-rounding-review/SKILL.md) ·
[Inspect the eighteen-case evaluation](./docs/institutional/knowledge-interface-pilot-cases.json) ·
[Read the knowledge foundation](./docs/institutional/knowledge-foundation.md)

The internal evaluation concerns instruction-set handling, with human review
of its outcomes still pending. It is not financial execution, independent
validation or an official consumer Skill release.

## Start reading or building

| Your interest | A useful route |
| --- | --- |
| Financial software knowledge | [Experts](./experts/README.md) and the discoveries above. |
| Research and source criticism | [Academic Research](./experts/research/README.md) and [methodology](./docs/institutional/research-methodology/README.md). |
| Legacy and mainframe experience | [Approved interviews](./experts/legacy/README.md#interviews). |
| Financial architecture, accounting or audit | [CoreDoc](./docs/coreDoc/core-doc.md) and [specialist perspectives](./experts/reviews/README.md). |
| Engineering adoption | [Architectural fit](./docs/institutional/architectural-positioning.md), [technical getting started](./docs/where-to-start.md), then the [implementation guide](./docs/implementation-guide.md). |
| Conformance evaluation | [Consumer guide](./conformance/consumer-guide.md); execution belongs in your environment. |
| AI-assisted engineering | [Local Money rounding pilot](./docs/institutional/knowledge-interface-pilot.md#use-the-local-pilot), [Agentic Contract](./agentic/README.md) and [AI research limits](./docs/institutional/research-methodology/ai-and-ethics.md). |

## Founder and governance

[Will Gittens](./docs/institutional/founder-positioning.md) is FinKore's Founder and Lead
Maintainer, responsible for direction, technical consistency and final integration.
The [selected portfolio and case studies](./docs/institutional/founder/README.md)
connect his documented project responsibilities to work readers can inspect.
Interviewees, source authors, specialists and AI-assisted contributions retain
separate attribution. The [governance overview](./docs/governance/README.md)
explains current authority, review and corrections alongside the
[contributor policy](./CONTRIBUTING.md#open-contributions-and-maintainer-authority).

## Contributing

Participation includes sharing implementation evidence, suggesting publications,
preserving professional experience, offering scoped expertise, challenging a
finding or improving documentation and acceptance cases. Start with
[knowledge contributions](./CONTRIBUTING.md#contribute-knowledge). Use Discussions
on the [GitHub project](https://github.com/willgittens/FinKore) for early questions,
or Issues for an ordinary defect or concrete correction. Use approved public
material and keep confidential details private.

Financial behavior proposals begin with a domain problem and CoreDoc alignment;
the specification, derived cases, traceability and Agentic metadata are reviewed
together where applicable. See the [first-contribution workflow](./CONTRIBUTING.md#make-your-first-contribution).
Potentially exploitable findings follow the [Security Policy](./SECURITY.md).

<a id="verify-repository-changes"></a>

For maintenance setup and `npm run verify`, use
[repository verification](./docs/where-to-start.md#verify-repository-changes).
These checks validate artifacts, not financial execution.

<a id="build-on-finkore-keep-your-product-yours"></a>

## Scope and licensing

Ledger posting, tax, FX sourcing, reconciliation, settlement and concrete accounting
models remain [outside current Core scope](./spec/README.md#scope-discipline-non-normative).
The work does not establish regulatory compliance, audit assurance, production
certification or universal financial correctness.

Project-owned materials use **MPL-2.0**, unless a file states otherwise. See
[Licensing](./LICENSING.md), the controlling [license text](./LICENSE) and
[contribution terms](./docs/governance/contributor-licensing.md).
[Define once. Build many times.](./docs/where-to-start.md) Your product and
implementation remain yours, subject to applicable license terms.

## Partners

FinKore acknowledges Savoia Barker for support during the project's development.
This acknowledgment does not imply financial validation or endorsement of the contract.

<p>
  <a href="https://savoiabarker.com/" target="_blank" rel="noopener noreferrer">
    <img src="./learn/img/SavoiaBarker.png" alt="Savoia Barker" width="200" />
  </a>
</p>

[Official website](https://finkore.dev) · [Institutional documentation](./docs/institutional/README.md)
