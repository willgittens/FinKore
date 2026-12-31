<p align="center">
  <img src="./learn/img/Finkore.png#gh-light-mode-only" alt="FinKore" width="280" />
  <img src="./learn/img/Finkore_White.png#gh-dark-mode-only" alt="FinKore" width="280" />
</p>

# FinKore

**Understanding financial software. Building better foundations.**

FinKore provides open financial domain knowledge for software engineers and AI
agents. It brings research, implementation studies and professional experience
together with a language-independent financial contract. Use its rules and
portable acceptance cases to design, implement and review software that handles
money, approvals, state changes and financial history.

[FinKore 3.0](./docs/releases/README.md#unreleased) is the unreleased website
edition. It connects investigations and expert reviews with the rules and
acceptance cases of the stable FinKore Core 2.1.0 contract.

[Explore evidence](#explore-the-knowledge) · [Read the contract](#the-finkore-core) ·
[Start building](#start-reading-or-building) · [Work with AI](#experimenting-with-ai-assisted-financial-engineering) ·
[Contribute](#contributing)

## Why FinKore exists

Financial decisions can outlast the languages and frameworks that implement them.
FinKore helps engineers understand those decisions and preserve their meaning.

- **Knowledge.** Research, code observations and professional accounts give
  context for financial engineering choices.
- **Contract.** Financial rules and acceptance cases describe behavior to preserve.
- **Application.** Your team uses the sources to guide implementation and review
  in its own technology stack.

## Explore the knowledge

- [Code Evidence](./experts/code-evidence/README.md) examines choices in pinned
  software editions.
- [Academic Research](./experts/research/README.md) traces interpretations to
  source readings and records open questions.
- [Legacy Archive](./experts/legacy/README.md) preserves approved accounts of
  mainframes, modernization and business knowledge.
- [Expert Reviews](./experts/reviews/README.md) records scoped specialist
  perspectives on financial controls.

<!-- BEGIN GENERATED FINKORE METRICS -->
Source snapshot `f23afb29edbd` (content fingerprint; no financial execution).

**475** [recorded implementation observations](docs/institutional/metrics/metric-definitions.md#code-observations) · **447** [specification requirements](docs/institutional/metrics/metric-definitions.md#spec-requirements) · **1,874** [published portable acceptance vectors](docs/institutional/metrics/metric-definitions.md#conformance-vectors).

[Definitions and interpretation](docs/institutional/metrics/README.md) · [Public data](learn/data/metrics.json).
These units are separate: recorded activity and published cases do not establish
independence, financial correctness, completed audits or implementation conformance.
<!-- END GENERATED FINKORE METRICS -->

## Selected discoveries

- [The MoneyPHP allocation observation](./experts/code-evidence/traceability.md#ce-finding-0001)
  distinguishes conserving an amount from deciding who receives its remainder.
- [Research consideration REV-0011](./experts/research/allFindings.md#rev-0011)
  shows how missing lifecycle context limits what “edit” tells us about history.
- [Otilia Borges's interview](./experts/legacy/interviews/002-otilia-borges.md)
  describes preserving business behavior during modernization.
- [Vandeir Silva's approval account](./experts/reviews/reports/001-vandeir-silva.md#er-0001-f07)
  illustrates why the subject of an approval matters.

## How FinKore investigates

Read the [research method](./docs/institutional/research-methodology/README.md)
and [worked investigations](./docs/institutional/research-methodology/cases.md)
to see how FinKore records what was examined, who contributed and where the
evidence is incomplete. Follow links between selected sources in the
[knowledge inventory](./docs/institutional/knowledge-inventory/README.md).

<a id="what-do-you-actually-get"></a>
<a id="what-the-core-covers"></a>
<a id="from-financial-principle-to-implementation"></a>

## The FinKore Core

**FinKore Core 2.1.0 stable** covers
[Money](./spec/money/README.md), [Workflow](./spec/workflow/README.md),
[Audit](./spec/audit/README.md), [Approvals](./spec/approvals/README.md) and
[Financial Entities](./spec/entities/README.md).
See [Core status](./spec/README.md#status) and [release notes](./docs/releases/README.md).

[CoreDoc](./docs/coreDoc/core-doc.md) states foundation-level financial obligations.
[Specifications](./spec/README.md) define requirements and portable errors.
The [conformance manifest](./conformance/manifest.json) lists portable case files,
and [traceability](./conformance/traceability.md) connects them to requirements.
The [Agentic Contract](./agentic/README.md) describes canonical operation
semantics, effects and safety boundaries for machine clients.

### Concrete example: rounding a monetary amount

A Money calculation yields `10.005 EUR`. When reducing precision,
[CORE-001.2](./docs/coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding)
requires a declared rule. The [rounding specification](./spec/money/rounding.md#requirements)
requires an explicit scale and mode. At scale 2, the
[published cases](./conformance/money/rounding.json) expect `10.01 EUR` with
`HALF_UP` and `10.00 EUR` with `HALF_EVEN`. Both expect the operand to stay unchanged.

Use the [rounding walkthrough](./docs/where-to-start.md#walk-through-one-rounding-case)
to find the exact case IDs, run them against your implementation and compare
its observations with the published expectations.

<a id="your-product-may-be-unique-your-financial-rules-dont-have-to-be"></a>

## Where FinKore fits

See where financial rules and evidence fit in design, implementation and review
in the [architecture reader](https://finkore.dev/architecture.html) and its
[technical chapter](./docs/institutional/architectural-positioning.md).
Your team chooses its technology and business policies, implements the rules
and verifies the results.

## Experimenting with AI-assisted financial engineering

Use [engineering prompts](./docs/institutional/website/prompt-library.md) and
[canonical operation semantics](./agentic/README.md) to guide source checking.
The [local Money rounding pilot](./docs/institutional/knowledge-interface-pilot.md#use-the-local-pilot)
is a script-free, read-only prototype that uses pinned financial sources. See the
[Skill instructions](./.agents/skills/finkore-money-rounding-review/SKILL.md).
Its [eighteen-case internal evaluation](./docs/institutional/knowledge-interface-pilot-cases.json)
covers instruction-set handling. Human review of outcomes is pending.
See the [AI research safeguards](./docs/institutional/research-methodology/ai-and-ethics.md)
and [future interface proposals](./docs/institutional/knowledge-foundation.md).
Consumer use and independent financial validation need separate evidence.

## Start reading or building

[Technical getting started](./docs/where-to-start.md) takes you from the contract
to portable examples. The [implementation guide](./docs/implementation-guide.md)
shows how the artifacts fit together, and the
[consumer guide](./conformance/consumer-guide.md) walks through verifying and
reporting results from your implementation.

## Founder and governance

[Will Gittens](./docs/institutional/founder-positioning.md) is Founder and Lead
Maintainer. His [engineering portfolio](./docs/institutional/founder/engineering-portfolio.md)
links to inspectable cases and attributes contributor and AI-assisted work.
The [governance overview](./docs/governance/README.md) describes decision authority.

## Contributing

[Contribute knowledge](./CONTRIBUTING.md#contribute-knowledge) by sharing evidence,
suggesting a source or challenging a finding. Follow the
[contributor workflow](./CONTRIBUTING.md#make-your-first-contribution) for a
correction or proposal. Use the [Security Policy](./SECURITY.md) for private
reporting of exploitable findings.

<a id="verify-repository-changes"></a>

[Repository verification](./docs/where-to-start.md#verify-repository-changes)
covers the local toolchain and checks.

<a id="build-on-finkore-keep-your-product-yours"></a>

## Scope and licensing

[Core scope](./spec/README.md#scope-discipline-non-normative) excludes ledger
posting, tax, FX sourcing, reconciliation and settlement. Conformance, audit
and regulatory claims require evidence specific to the implementation and use.

Project-owned materials use **MPL-2.0** unless a file states otherwise.
See the [license](./LICENSE),
[licensing guidance](./LICENSING.md) and
[contribution terms](./docs/governance/contributor-licensing.md) for applicable
terms.

## Partners

FinKore acknowledges Savoia Barker for support during the project's development.

<p>
  <a href="https://savoiabarker.com/" target="_blank" rel="noopener noreferrer">
    <img src="./learn/img/SavoiaBarker.png" alt="Savoia Barker" width="200" />
  </a>
</p>

[Official website](https://finkore.dev) · [Project documentation](./docs/institutional/README.md)
