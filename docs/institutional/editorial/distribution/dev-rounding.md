# DEV adaptation — rounding boundaries

**Prepared adaptation accepted with M08; not uploaded.** The canonical manuscript
is approved. Canonical deployment and explicit external posting authorization
remain required. Intended editorial
byline: FinKore, with source contributors credited. The founder may post only
under an approved account voice; this text invents no personal experience.

Proposed platform metadata, following the [official Forem article fields](https://developers.forem.com/api/v1):

```yaml
title: The rounding bug that a mode name cannot explain
description: Separate exact arithmetic, a deliberate rounding boundary and the mode applied there.
published: false
canonical_url: https://finkore.dev/article-rounding-boundaries.html
tags: softwareengineering, testing, programming
```

## Article adaptation

A calculation can use the expected rounding mode and still produce an unexpected
total. Before replacing the mode, inspect the sequence.

Take two exact amounts of 0.005 EUR. Deliberately round each to two decimal places
with HALF_UP, then add the results: 0.01 + 0.01 = 0.02 EUR. Add the original values
exactly first, then deliberately round the sum to the same scale: 0.010 becomes
0.01 EUR. This is a hypothetical example, not a policy recommendation for invoices
or taxes. The same mode acts on different values in the two sequences.

### Separate the operation from the boundary

A convenient formatter is a poor place to hide that decision. A reviewer needs
to distinguish an exact value, an arithmetic operation and the boundary at which
a composing application deliberately reduces precision.

FinKore's current [Money arithmetic requirements](https://github.com/willgittens/FinKore/blob/main/spec/money/arithmetic.md)
preserve exact representable results. Its [rounding requirements](https://github.com/willgittens/FinKore/blob/main/spec/money/rounding.md)
require an explicit target scale and mode. These are observable requirements,
not a request to adopt particular classes, packages or storage types.

A subtle division example reinforces the distinction. An explicit policy for a
nonterminating quotient does not silently round a finite exact quotient. Under
MONEY-ARITHMETIC-011, 1 EUR divided by 4 retains 0.25 EUR even when the supplied
policy has a coarser scale. A separate deliberate rounding operation asks another
question. Integration code that rounds every arithmetic result to display scale
would erase this distinction.

### Choose evidence that could reveal the defect

A positive-input example is also insufficient for a mode substitution. DOWN and
FLOOR differ on negative values: for -1/3 at scale 2, the expected amounts are
-0.33 and -0.34. The published paired cases make that difference observable.
They are acceptance artifacts, not executed results reported by this draft.

A useful review therefore asks two questions. Could the case distinguish the
wrong rounding mode? Could it distinguish rounding at the wrong point in the
sequence? A case that answers one may say little about the other. No single
aggregate or reassuring mode label answers both automatically.

### Keep policy with its owner

The hypothetical example does not choose the right commercial treatment of a
real amount. That belongs to the relevant domain and its actual obligations.
Its lesson is to make the sequence visible enough that a reviewer can evaluate
it, instead of assuming a currency display convention supplies the decision.

The canonical article, once authorized and deployed, is
`https://finkore.dev/article-rounding-boundaries.html`. Credit belongs to FinKore's
contract and conformance contributors; this is AI-assisted editorial analysis,
not independent specialist review. No financial operation was executed to produce
this adaptation. Source requirements remain authoritative if a summary is unclear.

## Posting check

Verify the actual canonical page, approved text and account authorization before
using the metadata. Keep the status false while preparing a platform draft. Check
rendering, citations, tags and exact arithmetic manually; do not call the platform
API or publish as part of this milestone.
