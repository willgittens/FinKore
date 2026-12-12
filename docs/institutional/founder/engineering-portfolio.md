# Will Gittens’s engineering portfolio

<a id="six-demonstrations-through-inspectable-work"></a>

Will Gittens leads and maintains FinKore. These cases show the decisions he
integrated, the trade-offs involved and the artifacts you can inspect.

<a id="case-a-financial-domain-complexity"></a>

## Making monetary rounding predictable

A library default can change how a negative amount is rounded. Will integrated
FinKore’s stronger Money contract, which requires an explicit scale and mode.
It distinguishes `DOWN` (toward zero) from `FLOOR` (toward negative infinity)
and gives teams acceptance cases that can catch an accidental substitution.

[Read the rounding rules](../../../spec/money/rounding.md#requirements) ·
[Inspect the acceptance cases](../../../conformance/money/rounding.json) ·
[Review the rounding case record](case-studies.md#case-a-financial-domain-complexity)

<a id="case-b-engineering-architecture"></a>

## Keeping a financial contract portable

Maintaining language packages and a runner tied repository work to specific
execution tooling. Will integrated the transition to specifications, portable
cases and operation semantics. The project keeps the contract portable across
stacks. Consumers supply the tools to run cases and report results.

[Explore the architecture](../../../learn/architecture.html) ·
[Read the conformance consumer guide](../../../conformance/consumer-guide.md) ·
[Review the architecture case record](case-studies.md#case-b-engineering-architecture)

<a id="case-c-research-methodology"></a>

## Comparing real allocation policies

Two systems can conserve the same amount and still give the last cent to
different recipients. Will coordinated the Code Evidence work and accepted
the research method. The MoneyPHP comparison preserves the alternative policy,
its source version and the limits of the reading, with credit to MoneyPHP’s
authors for the implementation and Codex for the recorded analysis.

[Read the last-cent comparison](../../../learn/finding-allocation.html) ·
[Review the research case record](case-studies.md#case-c-research-methodology)

<a id="case-d-multidisciplinary-collaboration"></a>

## Bringing banking practice into approval design

An application permission leaves open which financial content an approval
covers. Will integrated a specialist consultation into FinKore’s evidence,
keeping the complete responses and identifying translation and editorial analysis
separately. Vandeir Silva’s account helps identify the adjustment covered by an
approval. The report leaves open revalidation between approval and execution.

[Read Vandeir Silva’s consultation](../../../experts/reviews/reports/001-vandeir-silva.md#er-0001-f07) ·
[Review the collaboration case record](case-studies.md#case-d-multidisciplinary-collaboration)

<a id="case-e-legacy-preservation"></a>

## Preserving business knowledge through modernization

A short excerpt can lose the conditions that make a legacy system’s behavior
understandable. Will integrated Elaine Richardson’s approved interview into
the archive with her account, its context and a visible note where supplementary
material was withheld. Richardson retains credit for the professional experience
recorded there.

[Read Elaine Richardson’s interview](../../../experts/legacy/interviews/001-elaine-richardson.md) ·
[Review the preservation case record](case-studies.md#case-e-legacy-preservation)

<a id="case-f-ai-assisted-engineering"></a>

## Making AI-assisted engineering reviewable

Automatically generated counts can obscure what was counted and which data
was missing. Will accepted and integrated AI-assisted metrics work with
explicit counting units, source references, reproducible generation and an
explicit state for unavailable values. The checks verify metadata against its
inputs. Will retained responsibility for the definitions and how FinKore
represents the measurements.

[Inspect the metric definitions](../metrics/metric-definitions.md) ·
[Read the generation and verification workflow](../metrics/maintenance.md) ·
[Review the AI-assisted engineering case record](case-studies.md#case-f-ai-assisted-engineering)
