# Will Gittens’s engineering portfolio

<a id="six-demonstrations-through-inspectable-work"></a>

Will Gittens leads and maintains FinKore. The investigations show how he works
with software authors to decide what to observe and how to test it. The cases
that follow explain decisions he integrated into FinKore and link to their
evidence and technical artifacts.

## Featured engineering investigations

<!-- PUB-0023 -->

### KofBank

**When can an interrupted transfer already have moved money?** Melissa Monfre
dos Santos created KofBank and designed its COBOL decision boundary and journal
order. Will examined those choices in his interview with Melissa and compared
account balances, journal entries and posting records across a rejected transfer
and controlled interruptions.

In the local BRL 7.00 recovery test, one interruption returned an error after
the balances changed. Recovery left one debit and one credit. The separate
rejection left the observed records unchanged. Checking the records as well
as the response exposed a difference an error-only test would miss. The €7
article title is illustrative.

[Read the KofBank investigation](../../../learn/article-kofbank-case-study.html)

<!-- PUB-0024 -->

### Java Payment Core

**Which effect actually committed when two requests competed?** Leandro Moraes
created the Java payment core and brought his concurrency test to the discussion.
Will investigated the outcome by comparing HTTP responses, PostgreSQL records,
outbox creation events and the operational counter in a controlled local test.

One charge and its corresponding creation event committed. The other attempted
charge rolled back, while the creation counter rose twice. A follow-up compared
numeric amount equality with the representation used to identify a repeated
request. The investigation covers local commitment. Delivery and settlement
remain separate, and portable idempotency guarantees are still under discussion.

[Read the Java Payment Core investigation](../../../learn/article-java-payment-core-case-study.html) ·
[Follow the open discussion on idempotency](https://github.com/willgittens/FinKore/discussions/29)

## Engineering decisions behind FinKore

<a id="case-a-financial-domain-complexity"></a>

### Making monetary rounding predictable

A library default can change how a negative amount is rounded. Will integrated
FinKore’s stronger Money contract, which requires an explicit scale and mode.
It distinguishes `DOWN` (toward zero) from `FLOOR` (toward negative infinity)
and gives teams acceptance cases that can catch an accidental substitution.

[Read the rounding rules](../../../spec/money/rounding.md#requirements) ·
[Inspect the acceptance cases](../../../conformance/money/rounding.json) ·
[Review the rounding case record](case-studies.md#case-a-financial-domain-complexity)

<a id="case-b-engineering-architecture"></a>

### Keeping a financial contract portable

Maintaining language packages and a runner tied repository work to specific
execution tooling. Will integrated the transition to specifications, portable
cases and operation semantics. The project keeps the contract portable across
stacks. Consumers supply the tools to run cases and report results.

[Explore the architecture](../../../learn/architecture.html) ·
[Read the conformance consumer guide](../../../conformance/consumer-guide.md) ·
[Review the architecture case record](case-studies.md#case-b-engineering-architecture)

<a id="case-c-research-methodology"></a>

### Comparing real allocation policies

Two systems can conserve the same amount and still give the last cent to
different recipients. Will coordinated the Code Evidence work and accepted
the research method. The MoneyPHP comparison preserves the alternative policy,
its source version and the limits of the reading, with credit to MoneyPHP’s
authors for the implementation and Codex for the recorded analysis.

[Read the last-cent comparison](../../../learn/finding-allocation.html) ·
[Review the research case record](case-studies.md#case-c-research-methodology)

<a id="case-d-multidisciplinary-collaboration"></a>

### Bringing banking practice into approval design

An application permission leaves open which financial content an approval
covers. Will integrated a specialist consultation into FinKore’s evidence,
keeping the complete responses and identifying translation and editorial analysis
separately. Vandeir Silva’s account helps identify the adjustment covered by an
approval. The report leaves open revalidation between approval and execution.

[Read Vandeir Silva’s consultation](../../../experts/reviews/reports/001-vandeir-silva.md#er-0001-f07) ·
[Review the collaboration case record](case-studies.md#case-d-multidisciplinary-collaboration)

<a id="case-e-legacy-preservation"></a>

### Preserving business knowledge through modernization

A short excerpt can lose the conditions that make a legacy system’s behavior
understandable. Will integrated Elaine Richardson’s approved interview into
the archive with her account, its context and a visible note where supplementary
material was withheld. Richardson retains credit for the professional experience
recorded there.

[Read Elaine Richardson’s interview](../../../experts/legacy/interviews/001-elaine-richardson.md) ·
[Review the preservation case record](case-studies.md#case-e-legacy-preservation)

<a id="case-f-ai-assisted-engineering"></a>

### Making AI-assisted engineering reviewable

Automatically generated counts can obscure what was counted and which data
was missing. Will accepted and integrated AI-assisted metrics work with
explicit counting units, source references, reproducible generation and an
explicit state for unavailable values. The checks verify metadata against its
inputs. Will retained responsibility for the definitions and how FinKore
represents the measurements.

[Inspect the metric definitions](../metrics/metric-definitions.md) ·
[Read the generation and verification workflow](../metrics/maintenance.md) ·
[Review the AI-assisted engineering case record](case-studies.md#case-f-ai-assisted-engineering) ·
[See the separate local Money rounding experiment](../knowledge-interface-pilot.md#use-the-local-pilot)

## Continue exploring

[Follow the research methodology](../../../learn/methodology.html) ·
[Find related investigations and financial rules](../../../learn/evidence.html)

[Find Will’s professional contact on About](../../../learn/about.html#who) ·
[Contribute an engineering or professional perspective](../../../learn/network.html)
