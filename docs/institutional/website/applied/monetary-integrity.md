# Monetary integrity in financial software

An amount can look plausible while its currency, precision or residual policy
has changed. A useful review follows the meaning through each operation, rather
than checking only the final formatted total.

This non-normative overview is for developers, product teams and financial
specialists reviewing a bounded monetary sequence against FinKore Core 2.1.0.
It connects existing sources; it supplies neither a financial implementation
nor the business policy for an invoice, tax calculation or settlement.

## Direct answer

Keep exact monetary values and currency compatibility distinct from deliberate
precision reduction. When rounding is required, identify its target scale, mode
and application boundary. When splitting an amount, inspect both conservation
of the total and the declared residual policy. Verify applicable expected
observations without substituting a floating-point tolerance for exact meaning.

The foundation is [CoreDoc](../../../coreDoc/core-doc.md), followed by the
[Money specification](../../../../spec/money/README.md). The contract governs
these statements; this guide is an editorial explanation.

## Assumptions and a bounded allocation

Take the existing `money.allocate.equal.remainder-positive-001` case: an exact
`10.00 USD`, three equal positions and explicit target scale 2. The published
expected results are `3.34 USD`, `3.33 USD` and `3.33 USD`, in that order,
with the source operand unchanged. Inspect the complete input, requirements
and expectations in the [allocation vectors](../../../../conformance/money/allocation.json).

This illustrates the contract's declared-order residual rule. It is not a
statement that every real-world distribution should choose that recipient or
use scale 2. The [allocation specification](../../../../spec/money/allocation.md)
defines source representability, target scale, allowed methods and deterministic
residual placement. A different business policy needs an explicit account;
a conserved total alone cannot identify it.

These are published expectations. No money calculation, external implementation
or conformance execution was run to produce this guide.

## Four separate review questions

| Question | Current authority | What it does not decide |
| --- | --- | --- |
| Are the values and currency compatible? | [Money Representation](../../../../spec/money/representation.md), [Currency](../../../../spec/money/currency.md), MONEY-ARITHMETIC-001. | No implicit currency conversion, FX source or private currency namespace. |
| Can the arithmetic result remain exact? | MONEY-ARITHMETIC-007 through MONEY-ARITHMETIC-011 in [Money Arithmetic](../../../../spec/money/arithmetic.md). | A supplied coarser division policy does not silently round an exact finite quotient. |
| Where does deliberate precision reduction occur? | MONEY-ROUNDING-001, MONEY-ROUNDING-004 and MONEY-ROUNDING-007 in [Money Rounding](../../../../spec/money/rounding.md). | A familiar mode name or display scale does not choose the application's rounding boundary. |
| How is a remainder assigned? | [Money Allocation](../../../../spec/money/allocation.md), including MONEY-ALLOCATION-009 and MONEY-ALLOCATION-010. | Conservation is not a universal fairness, tax or settlement policy. |

## Failure cases that distinguish policies

The published negative-division pair uses `-1 / 3` with target scale 2.
`money.divide.negative-down-001` expects `-0.33 USD`;
`money.divide.negative-floor-001` expects `-0.34 USD`. DOWN moves toward zero;
FLOOR moves toward negative infinity. Both expectations are in
[rounded division vectors](../../../../conformance/money/rounded-division.json)
and their meanings are defined in the rounding specification. A positive-only
comparison can miss that substituted mode.

Another boundary is easier to hide: rounding individual inputs and rounding
their exact sum are different sequences. The already approved
[rounding-boundary article](../../../../learn/article-rounding-boundaries.html) works through
that illustration. The [internal-precision article](../../../../learn/article-internal-precision.html)
separates a source's reporting context from a universal calculation scale.
Neither article selects a new tax or invoice policy for the reader.

## Consumer responsibilities

The consumer chooses business policy, storage, parsing at system boundaries,
operation composition, integrations and execution. Record which operation may
reduce precision and where a representation can change. Inspect persisted and
transported observations when those boundaries belong to the claim; a correct
isolated calculation does not establish a correct end-to-end financial process.

The [responsibility view](../responsibilities.md) distinguishes those choices
from the contract. Do not equate exact decimal semantics with a mandated package,
native number type, persistence schema or application architecture.

## Existing evidence and its limits

The selected [allocation finding](../../../../learn/finding-allocation.html)
preserves CE-FINDING-0001's source edition, historical interpretation and scope.
The [allocation article](../../../../learn/article-last-cent-policy.html) explains why a
different residual recipient need not be a defect in another project's policy.
Use their original context rather than treating a narrow comparison as a ranking
of whole libraries. This overview introduces no new upstream experiment or claim.

Find portable cases through the [manifest](../../../../conformance/manifest.json),
then apply the [consumer guide](../../../../conformance/consumer-guide.md).
Record applicability, implementation/environment, observations and comparison
limits. Published case counts are not passed tests or exhaustive correctness.

## A source-aware reading prompt

Using FinKore Core 2.1.0, inspect one monetary sequence. Identify the exact
values, currency checks, any explicit rounding boundary and allocation policy.
Cite current requirement IDs and an applicable case that would expose a changed
mode or residual recipient. State assumptions, unsupported behavior and which
observations a consumer would still need to collect.

The [existing prompt library](../../../../learn/index.html#prompt-library) offers
general entry prompts. Model output must be checked against the sources; it is
not permission to execute, invent policy or disclose confidential transactions.

## Limits and attribution

This overview uses existing FinKore obligations, published case data and links
to approved editorial work. It does not define tax, interest, FX sourcing,
settlement, ledger posting, private currency semantics or a complete financial
product. It establishes no regulatory compliance, certification, adoption or
independent financial validation.

FinKore's contract contributors, original evidence authors and upstream software
authors retain their own attribution. No interview or specialist derivative is
introduced. AI assisted drafting and internal checks; exact guide approval and
public deployment remain separate events.
