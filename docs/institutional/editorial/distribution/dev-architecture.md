# DEV adaptation — contract and execution

**Prepared adaptation accepted with M08; not uploaded.** The canonical article
is approved; actual deployment and a separate external posting instruction remain
required.
Proposed byline: FinKore editorial, preserving project, source and AI attribution.

```yaml
title: A portable contract is not its execution tool
description: Inspect the ownership boundary between financial behavior, acceptance artifacts and consumer execution.
published: false
canonical_url: https://finkore.dev/article-contract-execution-boundary.html
tags: architecture, opensource, testing
```

## Article adaptation

A JSON acceptance case is not an execution result. It describes a request and an
expected observation. Someone still has to connect it to an implementation,
observe what happened and compare the two without changing the meaning.

That missing work is an ownership question before it is a command-line question.
Should a contract repository maintain every invocation path, or should consumers
own the execution machinery that fits their systems?

### The scope FinKore chose

The accepted architecture case records a transition in commit
`64a5ad48ba175ac2ef2f34ceef1ca6fdf8a9a34f`, dated 2 October 2026. FinKore removed
its maintained financial implementations and runner, retaining the specification,
portable cases and machine-client operation descriptions. Will Gittens's recorded
role is maintainer integration and direction. That does not establish exclusive
authorship of every idea or source contribution.

The current [consumer guide](https://github.com/willgittens/FinKore/blob/main/conformance/consumer-guide.md)
explains discovery, request interpretation, observations, applicability and claim
scope. A consumer supplies implementation dispatch, observation normalization,
comparison and reporting. The guide does not publish a maintained adapter API.

### Portability does not erase integration work

A team may expose result wrappers, exceptions or a service boundary appropriate
to its application. Those choices still need to preserve the portable meaning of
the case. A source fixture's metadata label does not require a production API
with the same name.

The same principle applies to Agentic operation metadata. Describing inputs,
outputs, effects and errors for a canonical operation does not create an
executable server, transport or authorization bypass. The financial contract
and a consumer's execution surface remain distinct.

### A trade-off, not a universal architecture prescription

Keeping a turnkey implementation and runner could reduce the work needed for an
initial local experiment. It would also assign those implementation and
integration responsibilities to the repository. FinKore's documented choice
accepts less turnkey execution here in exchange for a bounded maintenance scope.

There is no measured claim that the choice reduced consumer integration cost,
increased adoption or improved production outcomes. A reviewer can disagree with
the trade-off and propose evidence of a concrete consumer need. The point is to
make that decision visible rather than advertise an absent runner as forthcoming
installation work.

### Read a check according to its layer

Artifact validation can establish that a case is structurally valid and traces
to a requirement. A consumer run can establish observations about an actual
implementation and selected scope. Neither automatically supplies independent
financial validation or exhaustive correctness.

Before publishing a claim, identify which acceptance artifacts the contract
supplied and which execution evidence the consumer produced. That is a useful
review question even when two implementations have completely different internal
architectures.

The proposed canonical destination is
`https://finkore.dev/article-contract-execution-boundary.html`. The complete
[accepted source case](https://github.com/willgittens/FinKore/blob/main/docs/institutional/founder/case-studies.md#case-b-engineering-architecture)
retains attribution and unmeasured outcomes. This adaptation is AI-assisted
editorial work, not a new founder autobiography, benchmark or execution report.
