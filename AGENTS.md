# FinKore — Codex Agent Instructions

## Project overview

FinKore is an independent, open research and engineering initiative that
investigates and preserves financial software knowledge and develops explicit,
verifiable foundations for financial software. Experts owns non-normative
investigation and preservation; Core owns the financial contract; Network routes
participation through existing mechanisms. These are responsibilities, not staffed
entities. The accepted institutional baseline is linked below.

Core idea:

> CRUD is easy. Financial CRUD isn't.

FinKore Core is specification-first:

```text
Specification
      ↓
Conformance artifacts
      ↓
Agentic Contract
      ↓
Consumer-owned implementations and integrations
```

The repository publishes the contract and maintenance tooling. It does not
maintain a financial implementation, a Conformance Runner, a runner adapter API,
or installable language packages. Do not recreate those removed surfaces or
move financial behavior into repository tooling unless an explicitly accepted
change expands the project scope.

For institutional communication, start with [the institutional index](docs/institutional/README.md).
It records accepted positioning, supporting evidence, claim limits and recorded
founder decisions. Preserve its approval scope; it does not override financial
sources of truth or authorize changes to public communication.

The root README and Experts landing pages serve human discovery; use
[technical getting started](docs/where-to-start.md) for adoption and verification,
and [CONTRIBUTING](CONTRIBUTING.md) for participation and maintainer authority.
Milestones 01–04, including the knowledge inventory and methodology 0.1.0, have
[maintainer acceptance](docs/institutional/decision-log.md#consolidated-maintainer-acceptance).
Preserve source validation and publication permissions separately from this approval.
Update dated public counts from their canonical sources,
with units and limitations, when changing the claims. Do not silently accept a
method, refresh source review dates or infer publication permission from navigation.

Public metrics are derived in [the metrics layer](docs/institutional/metrics/README.md)
from versioned definitions and canonical records. Use `npm run metrics:build` and
`npm run metrics:check`; never edit generated numbers or infer units from labels.
The separate metrics CI job validates evidence metadata, including the existing
Python collection validators. Core verification must remain independent of it.
Milestone 05 definitions, public selections and explicit snapshot policy have
[maintainer acceptance](docs/institutional/decision-log.md#m05-acceptance);
source assessments and financial validation remain separate.

For founder claims and attribution, use the [founder register](docs/institutional/founder/evidence-register.md)
and existing contribution portfolio. The [governance overview](docs/governance/README.md)
explains existing authority without replacing CONTRIBUTING or financial sources.
M06 biographies, positioning and proportionate governance refinements have
[founder acceptance](docs/institutional/decision-log.md#m06-acceptance), effective
2026-11-25. Preserve its bounded scope and source/participant permissions; do not
infer credentials, reassign external or AI-assisted authorship, or change remote
authority from prose. New personal wording and external actions need their own
applicable authorization; accepted M06 copy needs no repeat approval.

## Repository responsibilities

### `/spec`

Canonical financial behavior. It defines normative requirements, invariants,
portable errors, domain terminology, and observable semantics.

Normative keywords include MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY. The
specification defines behavior, not implementation architecture. If behavior is
ambiguous, identify the specification gap instead of choosing semantics from a
fixture, historical implementation, language default, or imagined API.

### `/conformance`

Language-independent acceptance artifacts derived from `/spec`:

- the discovery manifest;
- JSON schemas;
- vector files;
- conventions and consumer guidance;
- requirement traceability;
- mutation-sensitive and boundary cases.

Conformance artifacts do not become a second specification. The repository
validates their structure and traceability but does not execute them against a
financial implementation. Consumers own implementation dispatch, normalized
observation, comparison, and reporting.

Do not add a runner contract, command-line protocol, transport envelope, or
language-specific adapter API to make the fixtures executable here.

### `/agentic`

The Agentic Contract describes canonical operation semantics for machine
clients. Operation identifiers use:

```text
finkore.<domain>.<operation>
```

Do not invent aliases for existing operations. Agentic metadata may describe
inputs, outputs, errors, effects, preconditions, postconditions, and safety
properties, but it must not override `/spec` or imply an executable server,
agent framework, transport, or authorization bypass.

### `/docs/coreDoc`

CoreDoc states foundation-level financial obligations. `/spec` refines those
obligations and must not silently contradict them. CoreDoc fields such as
`Introduced`, `Last updated`, and `Last updated on` are normative governance
metadata; do not alter them during editorial scope cleanup.

### `/experts`

Non-normative expert evidence is grouped under `experts/code-evidence`,
`experts/legacy`, `experts/research`, and `experts/reviews`. Preserve each
collection's local instructions, source records, stable identifiers, and review limitations.
Moving or publishing evidence does not accept a financial requirement.

The global `experts/traceability.json` and Markdown view are generated from
collection-local curation. Shared evidence tools live in `experts/tools`;
source-specific validators remain in force. Preserve curation, freshness,
independent validation and publication authorization as separate states.
Do not hand-edit the global index or make normative verification depend on it.

### `/docs/tools`

Repository-maintenance tools validate published artifacts, traceability,
architecture, documentation, and licensing. They must remain domain-neutral and
must not calculate financial outcomes or implement a FinKore operation.

Each executable tool must begin with a comment explaining its purpose, effects,
and that it does not define financial behavior. Verification runs locally and
in `.github/workflows/verify.yml` using the same `npm run verify` command.
Verification jobs validate repository artifacts; they must not execute financial
behavior, publish releases, or receive repository secrets. The separate Learn
deployment workflow may publish only `learn/` from `main`, with hosting secrets
restricted to its `production` Environment deployment job.

## Source-of-truth order

When working on financial behavior, consult artifacts in this order:

1. `docs/coreDoc/core-doc.md` for foundation-level obligations.
2. `/spec` for precise normative behavior.
3. `/conformance` for portable acceptance cases and traceability.
4. `/agentic` for canonical operation semantics where applicable.
5. Git history and release notes for historical context only.

Current normative text wins over historical implementation behavior. A vector
that expects undefined behavior exposes an inconsistency; it does not authorize
inventing a rule.

## Development workflow

For new or changed financial behavior, use this sequence:

```text
Domain problem
      ↓
CoreDoc alignment
      ↓
Specification and stable requirement ID
      ↓
Conformance case and traceability
      ↓
Agentic metadata when applicable
      ↓
Artifact validation and adversarial review
      ↓
Consumer-owned implementation and execution
```

Before changing behavior:

1. Read the owning specification documents.
2. Identify existing requirement and portable error IDs.
3. Read related vectors and traceability entries.
4. Read Agentic metadata for affected canonical operations.
5. Confirm that the desired behavior is already defined or update the
   specification first.
6. Add positive, negative, boundary, invariant, and mutation-sensitive cases as
   appropriate.
7. Update all affected documentation and metadata in the same change.
8. Run the repository verification suite.

Do not start from a proposed class, method, package, runner feature, or
framework abstraction.

## Conformance artifact rules

Use `conformance/manifest.json` as the only vector discovery entry point. Keep
schema and format versions separate from the FinKore Core version.

Every vector must:

- have a stable, unique vector ID;
- reference valid normative requirement IDs;
- use canonical operation labels or the documented conformance-local label;
- express portable input and expected observation data;
- remain deterministic and language-independent;
- avoid prescribing a production API or internal architecture.

Do not silently change expected results to match historical implementation
behavior. If the specification and a vector disagree, investigate and repair
the correct layer.

Fixture metadata may retain historical labels such as `adapter` where they are
part of the published format or case history. Do not interpret those labels as
a maintained adapter API.

## Financial testing principles

Conformance cases should make plausible defects fail, not merely demonstrate a
happy path.

### Exactness

Never encode approximate binary floating-point comparison for Money. Monetary
values use exact FinKore decimal semantics.

### Determinism

Portable behavior must not depend on wall-clock time, host timezone, locale,
network calls, external FX providers, filesystem order, or uncontrolled
randomness. Inject explicit context when time, facts, policy, or state matters.

### Failure atomicity

Where a failed operation is non-mutating, expected observations must cover the
unchanged state as well as the portable error.

### Mutation sensitivity

Critical cases must detect defects such as removed currency checks, changed
arithmetic operators, altered rounding modes, bypassed workflow guards,
mutable audit history, invalid approval reuse, Entity identity changes, and
portable error substitutions. Consumers may use mutation testing or an
equivalent defect-resistance method; the repository publishes cases and
traceability, not language-specific mutation runs.

## Stable identifiers and portable errors

Do not casually rename requirement IDs, vector IDs, portable error codes, or
canonical operation IDs. Search all references before changing a stable
identifier and document the compatibility impact.

Use the compatibility policy in `spec/conventions.md` to classify changes.
For changed observable behavior, document consumer migration impact and update
the affected specification, conformance artifacts, Agentic metadata, public
documentation, and repository-tool checks in the same change. Consumer-owned
implementation changes and execution evidence are outside that gate.

Never reuse a retired requirement identifier. Before assigning an identifier,
check Git history and `docs/releases/README.md` as well as the active inventory.
When retiring a requirement, review the exact requirement diff, preserve all
continuing obligations, remove obsolete active references and traceability
rows, and recompute totals. Keep original definitions in Git history and record
the sunset under Unreleased in the existing release notes until released.

Portable error codes are language-independent. Exception types, messages,
stack traces, HTTP statuses, and result-wrapper designs are consumer choices.
Do not create a portable error that `/spec` does not define.

## Money and rounding

Before changing Money behavior, inspect `spec/money/` and
`conformance/money/`.

Money uses exact decimal semantics. Currency compatibility is explicit.
Rounding is explicit when required, and calculation scale is not automatically
the currency minor-unit scale. Portable modes are defined in
`spec/money/rounding.md`; in particular, `DOWN` and `FLOOR` are not
interchangeable for negative values.

Do not infer private/non-fiat currency namespace semantics beyond the current
specification.

## Scope discipline and deferred topics

Do not implement or specify a future domain merely because it appears useful.
Deferred areas include private currency namespaces, concrete ledger posting,
tax, FX sourcing, reconciliation, payment settlement, workflow migration and
distributed coordination, distributed audit total ordering, unrestricted
approval graphs, dynamic approver resolution, delegation, escalation, and
concrete correction/reversal accounting effects.

If a requested artifact requires resolving a deferred issue, report the gap.

## Documentation synchronization

Expert Review is ongoing consultation, not a blanket prerequisite for development
or publication. Respect explicit maintainer acceptance of a bounded release scope
while recording pending specialist reviews honestly. Do not infer specialist
sign-off from that acceptance. Route subsequent findings through the existing
specification-first workflow and compatibility policy; technical publication
gates and demonstrated blocking defects still require resolution.

Tests and documentation are part of the contract. For each meaningful change,
review whether it requires updates to:

- CoreDoc;
- `/spec`;
- conformance schemas, vectors, conventions, and traceability;
- Agentic operation metadata;
- the root or package-level README files;
- `docs/implementation-guide.md` and consumer guidance;
- repository tools and their tests;
- `AGENTS.md`;
- any active working plan, when present during development.

Documentation must describe the repository that exists now. Git history
and release notes may describe removed implementations and past execution
results, but current-facing documentation must label those claims as historical
and must not present old install commands, API examples, support tables, or test
counts as current capability.

Release summaries belong only in `docs/releases/README.md`. Keep them concise.
Do not create closure reports, alignment records, checksums, provenance reports,
or review-evidence documents. Do not record planned or unreleased work as a
completed release.

Completed and superseded plans belong in ordinary Git history, not the released
tree or a copied archive. An active working plan may remain during development;
move enduring contributor and release procedures into existing guidance and
remove the final plan before stable publication. Published contract documents
and verification must not depend on planning files. Concise release summaries
remain in `docs/releases/README.md`.

Stable publication requires the separate `npm run release:check` gate described
in `docs/tools/README.md`, after ordinary local verification. Exercise it on a
disposable proposed-release tree during preparation and repeat it on the actual
final tree after removing the last working plan, before tagging. Development
verification does not waive publication checks. Do not promote the working
contract merely to make this stricter gate pass during earlier milestones.

## Institutional website

Read [website architecture](docs/institutional/website/README.md) and
[maintenance](docs/institutional/website/maintenance.md) before changing the portal.
Canonical Markdown and approved source selections own content; `learn/` contains
generated public readers. Keep the accepted brand, editorial layouts and local
assets. Never publish entire research directories or founder drafts by discovery.
Consume public metrics from M05 outputs without inventing measures or trends.
Use `npm run website:build` for deterministic regeneration with the current asset
version; refresh selected evidence through the separate content workflow.
`npm run verify`, `npm run website:content:check` and applicable metrics checks
have distinct responsibilities. Search has an exact page-specific interaction
profile; other pages cannot inherit it. Local preview does not authorize remote
deployment, new participant reuse or source validation. M07 was accepted by the
founder on 2026-11-25; public deployment requires separate authorization.

## Editorial publications

Read [editorial guidance](docs/institutional/editorial/README.md) before drafting or
changing a publication. The publication registry owns PUB identities, source
receipts, attribution, status and visibility; original knowledge records remain
canonical. New articles need a human approval receipt and appropriate source
permission. Never promote a draft through a build. Review previews stay outside
`learn/` in temporary local trees. Run `npm run editorial:check` for full source
freshness and permissions; public source checks also run at the publication gate.
External posting, outreach and deployment require their own authorization.
M08 was accepted on 2026-11-26, including six manuscripts with recorded approval
receipts. PUB-0011 and PUB-0013 remain on derivative-permission hold. Deployment
and external distribution require separate authorization.

For relaunch readiness, scoped external review and recorded adoption, use the
[M09 operational index](docs/institutional/relaunch/README.md). Actual external
feedback needs an identifiable participant, scope and source; internal simulations
are not external validation. Public-safe records need separate disclosure/reuse
permissions and `npm run engagement:check`; private outreach stays outside the
repository. M09 and its delivered institutional/founder copy, visual application,
conditional procedures and priorities were accepted on 2026-11-26; see the
[acceptance scope](docs/institutional/decision-log.md#m09-acceptance). Accepted
copy needs no repeat approval. Concrete external execution details, operational
checks and participant permissions remain separate from this acceptance.

## Node toolchain and local verification

The maintained toolchain requires Node `>=24.11.0 <25`.

Before running Node commands, check the machine environment. If a suitable
`node` is unavailable, look under the repository-local `.tools` directory and
use its Node binary. If neither exists, bootstrap the supported Node toolchain
under `.tools` according to `docs/tools/README.md`.

Financial implementation builds in Python or Java, Maven, language-package builds,
native implementation tests, coverage, financial conformance execution and mutation
testing are not repository-maintained verification gates. The separate metadata
metrics workflow reuses existing Python 3.10+ collection validators; it
does not add Python or evidence catalogs to the Core verification command.

For a meaningful repository change, run:

```text
npm ci --no-audit
npm run verify
```

The verification suite checks artifact schemas, conformance vectors,
traceability, Agentic consistency, repository architecture, tool tests,
documentation links, and licenses. It is local after dependency installation
and does not query a vulnerability advisory service. Run
`npm run dependencies:audit` separately when a fresh network-backed dependency
review is required, and report its time and scope independently. Passing either
check does not prove that an external implementation conforms or that financial
behavior is exhaustively tested.

## Change discipline

Keep changes scoped. Do not refactor unrelated artifacts, broaden a milestone,
weaken mutation-sensitive cases, or change normative behavior during editorial
cleanup. Preserve architectural boundaries and stable identifiers.

If code and specification disagree, investigate rather than assuming either is
correct. Correct incompleteness is better than false financial precision.

Before completing significant work, explicitly evaluate:

```text
Did this change affect CoreDoc or normative requirements?
Did it require new or updated conformance cases and traceability?
Did it affect portable errors or stable identifiers?
Did it affect Agentic operations, effects, or safety metadata?
Did it require repository-tool or tool-test changes?
Did it leave any current-facing documentation stale?
Did all applicable local verification checks and separately required dependency
reviews pass?
```

## When requirements are unclear

Search `/spec`, `/conformance`, `/agentic`, CoreDoc, and traceability. If the
observable result is still undefined, state:

> This behavior is not currently defined by FinKore Core.

Describe the artifacts reviewed, plausible interpretations, and financial or
control impact. Do not fill the gap with an implementation guess.
