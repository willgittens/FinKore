// SPDX-License-Identifier: MPL-2.0
// Editorial reading selection. The official archive remains in research.md.
export const works = {
  "distributed": {
    "title": "An architectural model for ensuring financial accuracy and consistency of data in distributed operating systems",
    "by": "Mikhaylov, Omorov & Izripov · 2026",
    "authors": "Mikhaylov Bogdan, Omorov Akzholbek and Izripov Iusup",
    "doi": "10.29013/EJTNS-26-4-82-90"
  },
  "goldberg": {
    "title": "What Every Computer Scientist Should Know About Floating-Point Arithmetic",
    "by": "David Goldberg · 1991",
    "authors": "David Goldberg",
    "doi": "10.1145/103162.103163"
  },
  "friedrich": {
    "title": "Unbiased Matrix Rounding",
    "by": "Friedrich et al. · 2007",
    "authors": "Tobias Friedrich, Benjamin Doerr, Christian Klein and Ralf Osbild",
    "doi": "10.1016/j.endm.2007.01.007"
  },
  "higham": {
    "title": "The Accuracy of Floating Point Summation",
    "by": "Nicholas J. Higham · 1993",
    "authors": "Nicholas J. Higham",
    "doi": "10.1137/0914050"
  }
}

export const notes = {
  "retry": {
    "label": "Retry",
    "work": "distributed",
    "topic": "Payments",
    "q": "When does a retry become a new instruction?",
    "art": "transfer",
    "loc": "p. 87 · Equation 3",
    "url": "https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf#page=6",
    "story": "An order for €7 goes through. The reply never arrives. A second request carries the same key and asks for €7.01. What should the service do?",
    "source": "The authors propose a conflict when the same key comes back with different normalized content. Repeating an identical instruction may produce at most one financial change.",
    "reading": "Include the amount and currency in the comparison. Decide how to treat extra decimals before two requests can be called identical.",
    "limit": "The paper leaves the exact rules for comparing decimal amounts to the application. This example does not report a live payment.",
    "test": "Keep the key fixed. Retry €7 as €7.01 and confirm that the original posting is untouched.",
    "claim": "A reused key always means the same payment.",
    "answer": "Contradicted",
    "why": "The model explicitly accounts for different normalized content under a reused key.",
    "record": "rev-0002"
  },
  "duplicate": {
    "label": "Duplicate",
    "work": "distributed",
    "topic": "Audit",
    "q": "Can a duplicate payment still balance?",
    "art": "scales",
    "loc": "p. 87 · Equation 2",
    "url": "https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf#page=6",
    "story": "A customer paid €7 for one order. Two €7 debits appear on the statement. Every debit has a matching credit. Which check failed?",
    "source": "The model balances debits and credits within each currency. The authors point out that a repeated transaction can satisfy that condition.",
    "reading": "Count the financial effects linked to one authorized instruction. A second debit and credit can leave the journal perfectly balanced.",
    "limit": "A matching total alone cannot identify a duplicate. Two identical amounts might belong to two separate orders.",
    "test": "Post one authorized transfer twice in a test ledger. Compare the net amount with the count of transfers per instruction.",
    "claim": "Matching debits and credits rule out a duplicate.",
    "answer": "Contradicted",
    "why": "Posting a second balanced pair leaves the difference at zero.",
    "record": "rev-0006"
  },
  "lag": {
    "label": "Report lag",
    "work": "distributed",
    "topic": "Audit",
    "q": "What if the report is one entry behind?",
    "art": "journal",
    "loc": "p. 88 · Equation 5",
    "url": "https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf#page=7",
    "story": "The journal includes a €7 payment at position 42. A report ends at 41. The two totals differ by €7. Has anything gone missing?",
    "source": "The authors compare the journal and a derived view at a shared position. They also describe a separate limit for how far the view can lag.",
    "reading": "Write down both positions. Rebuild the totals at 41, then check whether the report reaches 42 within the agreed time.",
    "limit": "The paper does not set a deadline for this report. A consistent view can still be too old for its intended use.",
    "test": "Hold the report at 41 while the journal advances. Compare matching positions and track the delay as a separate outcome.",
    "claim": "A discrepancy can come from comparing different journal positions.",
    "answer": "Supported",
    "why": "The authors require both views to describe the same journal position."
  },
  "display": {
    "label": "Display",
    "work": "goldberg",
    "topic": "Precision",
    "q": "What did the receipt leave out?",
    "art": "receipt",
    "loc": "Rounding Error · Floating-point Formats",
    "url": "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html",
    "story": "Two inputs, €7.00 and €7.004, can both appear as €7.00 on a receipt. Should those requests count as identical?",
    "source": "Goldberg explains why some decimal fractions cannot be represented exactly with a finite binary significand.",
    "reading": "A display can hide a difference. Here the two inputs are already different as exact decimals, even before conversion to binary.",
    "limit": "Representation error and display rounding are separate issues. The paper does not specify which inputs a payment service must accept.",
    "test": "Compare the original decimal strings, exact values and displayed amounts. Write down when the input policy would reject one.",
    "claim": "A payment service must accept every amount it can display.",
    "answer": "Beyond scope",
    "why": "The paper covers numerical representation. The acceptance rule is a separate choice."
  },
  "split": {
    "label": "Daily split",
    "work": "friedrich",
    "topic": "Allocation",
    "q": "Who gets the cent on day two?",
    "art": "ledger",
    "loc": "p. 41 · Abstract",
    "url": "https://hpi.de/friedrich/docs/publications/2007/ENDM_b.pdf",
    "story": "Two sellers share one cent a day for two days. The money has to arrive in whole cents. Can both sellers finish with one cent?",
    "source": "The researchers study how to round a matrix while keeping errors below one unit for each row, each column and the total.",
    "reading": "Put sellers in rows and days in columns. Pay A on Monday and B on Tuesday. Reverse the order and all four totals still match.",
    "limit": "The bounds do not decide who goes first. A payout agreement needs a way to resolve the tie.",
    "test": "Try both orders. Verify the total for each seller and day, then inspect the recipient of the first payment.",
    "claim": "The seller listed first must receive the first cent.",
    "answer": "Beyond scope",
    "why": "Both schedules can satisfy the same row and column totals."
  },
  "summation": {
    "label": "Summation",
    "work": "higham",
    "topic": "Precision",
    "q": "Can the order of addition matter?",
    "art": "sum",
    "loc": "p. 783 · Abstract and introduction",
    "url": "https://nhigham.com/wp-content/uploads/2023/10/high93s.pdf",
    "story": "A batch and an online report contain the same entries. One adds them in arrival order, the other by size. How could we isolate the difference?",
    "source": "Higham compares methods for floating-point summation. Their relative accuracy depends on the inputs and method.",
    "reading": "Hold the values fixed, change their order and use an exact sum as a control. Keep any earlier fee rounding visible.",
    "limit": "This comparison cannot tell us whether either system uses floating point. The data types and rounding steps need inspection.",
    "test": "Sum 10¹⁶, 1 and −10¹⁶ in binary64, then cancel the two large values first. Compare both answers with the exact sum of 1.",
    "claim": "One summation method is always the most accurate.",
    "answer": "Contradicted",
    "why": "The paper describes how accuracy varies with the problem."
  }
}

export const questions = {
  "duplicate-retry": "Which check connects a balanced payment to the instruction that authorized it?",
  "lag-retry": "If a report lags behind a retry, what would establish the first request’s outcome?",
  "display-retry": "If €7.004 appears as €7.00, what should a retry compare?",
  "retry-split": "How should a retried split preserve the original choice of recipient?",
  "retry-summation": "Should the identity of a request depend on the order in which the service adds the lines?",
  "duplicate-lag": "Check both the identity of each instruction and the position of each report.",
  "display-duplicate": "Could two distinct charges look identical on a statement and both balance?",
  "duplicate-split": "What do totals tell us about the recipient of a payment?",
  "duplicate-summation": "Does a zero difference prove exact arithmetic or could rounding have hidden an error?",
  "display-lag": "How would you distinguish a stale balance from a rounded display?",
  "lag-split": "At which journal position can we compare the payouts for both sellers?",
  "lag-summation": "How would you isolate the order of addition from a missing entry?",
  "display-split": "If both half cents look like one cent, what should actually be paid?",
  "display-summation": "Which differences arise when we store an input and which when we add the inputs?",
  "split-summation": "Could the order of summation change a tie between two sellers?"
}

export const presets = [
  {
    "pair": [
      "duplicate",
      "retry"
    ],
    "label": "Paid twice?",
    "headline": "Two charges. <em>How many orders?</em>"
  },
  {
    "pair": [
      "retry",
      "display"
    ],
    "label": "Same payment?",
    "headline": "When are two payments <em>the same?</em>"
  },
  {
    "pair": [
      "duplicate",
      "lag"
    ],
    "label": "Matching totals",
    "headline": "The totals match. <em>Can we trust them?</em>"
  },
  {
    "pair": [
      "split",
      "duplicate"
    ],
    "label": "Who got paid?",
    "headline": "Every cent is there. <em>Who got it?</em>"
  },
  {
    "pair": [
      "display",
      "summation"
    ],
    "label": "Precision",
    "headline": "Where did we <em>lose precision?</em>"
  }
]

export const walks = {
  "Audit": {
    "title": "The missing €7",
    "art": "journal",
    "pair": [
      "lag",
      "duplicate"
    ],
    "intro": "An analyst sees €7 less on a report than in the journal. Both records start at €100. A €7 sale arrives at position 42.",
    "choices": [
      "Report at 41",
      "Compare at 41",
      "Report at 42"
    ]
  },
  "Allocation": {
    "title": "A cent for each seller",
    "art": "ledger",
    "pair": [
      "split",
      "duplicate"
    ],
    "intro": "Two sellers share a cent each day. They have agreed to receive one cent each over two days. Who goes first?",
    "choices": [
      "A first",
      "B first",
      "A both days"
    ]
  },
  "Precision": {
    "title": "Where did the 1 go?",
    "art": "sum",
    "pair": [
      "summation",
      "display"
    ],
    "intro": "Add a very large number, a unit and its opposite in binary64. The exact sum is 1. Try cancelling the two large numbers first.",
    "choices": [
      "Unit in the middle",
      "Cancel first"
    ]
  }
}

export const verdicts = [
  "Supported",
  "Beyond scope",
  "Contradicted"
]

export const noteHeadings = [
  "What the paper says",
  "Our reading",
  "Where the evidence stops",
  "A test to try"
]

export const art = {
  "investigationscene": {
    "title": "One order, two receipts",
    "caption": "Two debits can have matching credits. Count the instructions that authorized them.",
    "note": "duplicate",
    "src": "img/conformance/investigation.webp",
    "alt": "Two readers compare receipts with an open book.",
    "small": true
  },
  "postings": {
    "title": "One pair of entries",
    "caption": "A €7 debit offsets a €7 credit. The journal balances.",
    "note": "duplicate",
    "src": "img/evidence/postings.webp",
    "alt": "An adding machine beside an itemized slip.",
    "small": true
  },
  "scales": {
    "title": "What balance misses",
    "caption": "A second balanced pair still adds up to zero. Check how many orders the customer placed.",
    "note": "duplicate",
    "src": "img/evidence/scales.webp",
    "alt": "A balance holds two equal stacks of coins.",
    "small": true
  },
  "envelopes": {
    "title": "Two separate instructions",
    "caption": "Two equal transfers may be legitimate. Are there two independent authorizations?",
    "note": "duplicate",
    "src": "img/article-index/envelopes.webp",
    "alt": "A hand sorts sealed envelopes.",
    "small": true
  },
  "balances": {
    "title": "A reversal leaves a trace",
    "caption": "A refund changes the net amount. The two original transfers remain part of the history.",
    "note": "duplicate",
    "src": "img/evidence/balances.webp",
    "alt": "An arrow leads from one stack of coins to another.",
    "small": true
  },
  "cafe": {
    "title": "Back at the counter",
    "caption": "The café sees a timeout. The customer already sees the debit. What should the second request carry?",
    "note": "retry",
    "src": "img/research-notes/cafe-1536.webp",
    "alt": "A customer shows a phone to the barista beside a card terminal.",
    "small": false
  },
  "transfer": {
    "title": "Look up the first request",
    "caption": "Match the key and normalized content before treating an attempt as a repeat.",
    "note": "retry",
    "src": "img/evidence/transfer.webp",
    "alt": "A phone displays a warning beside a magnified statement.",
    "small": true
  },
  "receipt": {
    "title": "Which amount was sent?",
    "caption": "Formatting can hide a fraction of a cent. Keep the original value for the comparison.",
    "note": "display",
    "src": "img/agentic/receipt.webp",
    "alt": "A customer holds a receipt next to a coin.",
    "small": true
  },
  "journal": {
    "title": "One entry behind",
    "caption": "Check the journal position of the report before comparing totals.",
    "note": "lag",
    "src": "img/specifications/record.webp",
    "alt": "A pen marks the last entry in a journal.",
    "small": true
  },
  "ledger": {
    "title": "The two-day split",
    "caption": "Two days, two sellers and a cent each day. Switching the order preserves all the totals.",
    "note": "split",
    "src": "img/article-index/ledger.webp",
    "alt": "A pen and calculator lie on a ledger.",
    "small": true
  },
  "sum": {
    "title": "The order of addition",
    "caption": "When a small number sits between two very large ones, the order can matter.",
    "note": "summation",
    "src": "img/agentic/calculator.webp",
    "alt": "A coin beside a mechanical adding machine.",
    "small": true
  },
  "investigate": {
    "title": "Read the claim again",
    "caption": "Find the exact sentence the claim depends on. Identify what it leaves undecided.",
    "note": "duplicate",
    "src": "img/article-index/investigate.webp",
    "alt": "A magnifying glass highlights a line of a study.",
    "small": true
  },
  "desk": {
    "title": "Read across notes",
    "caption": "A single publication can lead to several notes. Count distinct sources as well as notes.",
    "note": "lag",
    "src": "img/architecture/research.webp",
    "alt": "A reading desk with a lamp and a book.",
    "small": true
  },
  "archive": {
    "title": "Return to the source",
    "caption": "Follow the locator in each note to check the editorial interpretation.",
    "note": "retry",
    "src": "img/search/archive.webp",
    "alt": "A magnifying glass rests against a file drawer.",
    "small": false
  }
}

export const editor = {
  "tasks": {
    "Explain the note": {
      "instruction": "Explain the argument in everyday language and illustrate it with a new example.",
      "minimum": 1
    },
    "Compare notes": {
      "instruction": "Compare the selected notes. Identify common premises, different questions and any shared sources. Describe the limit of combining them.",
      "minimum": 2
    },
    "Challenge our reading": {
      "instruction": "Test the editorial interpretation against the source. Try a counterexample, state the strongest objection and explain what would change your conclusion.",
      "minimum": 1
    },
    "Design a test": {
      "instruction": "Derive a small acceptance case for each reading. State assumptions, inputs, observable output and one exception.",
      "minimum": 1
    },
    "Trace the example": {
      "instruction": "Walk through the example step by step. Distinguish the calculation from the policy choice.",
      "minimum": 1
    },
    "Find missing evidence": {
      "instruction": "Identify the most important unresolved assumption and name the evidence needed to resolve it.",
      "minimum": 1
    },
    "Plan a reading list": {
      "instruction": "Arrange the selected notes in a reading sequence. Give a question for each stop, identify shared sources and propose a test for the last step.",
      "minimum": 1
    },
    "Map the evidence": {
      "instruction": "Build a matrix with a row per note. Identify the source, claim, reasoning, scope and a way to verify it.",
      "minimum": 1
    },
    "Check independence": {
      "instruction": "Trace every note to its original publication. Check for overlapping authors and reused evidence. Treat unknown independence as unknown.",
      "minimum": 2
    },
    "Reconcile differences": {
      "instruction": "Identify the apparent disagreement. Test whether the inputs, terms, premises or outcomes differ before drawing a conclusion.",
      "minimum": 2
    },
    "Draft a policy": {
      "instruction": "Draft two plausible policies. List their tradeoffs and test both against boundary cases. Label each policy as a proposal.",
      "minimum": 1
    },
    "Review my system": {
      "instruction": "Ask what my implementation actually does before assessing it. Separate observed behavior, inferred behavior and the evidence still needed.",
      "minimum": 1
    }
  },
  "directions": {
    "Check the claim": "State exactly what follows from the selected passage.",
    "Change an assumption": "Change one premise while keeping the other inputs fixed.",
    "Find a counterexample": "Give a minimal case that breaks the proposed interpretation.",
    "Review the method": "Inspect whether the study method supports this use.",
    "Check independence": "Explain which conclusions rely on the same publication.",
    "Identify missing evidence": "Name a decisive observation and what it would rule out."
  },
  "langs": [
    "English",
    "Português (Brasil)",
    "Deutsch",
    "Español",
    "Français"
  ],
  "formats": [
    "Short explanation",
    "Evidence table",
    "Given / When / Then",
    "Review checklist",
    "Decision memo",
    "Reading plan",
    "Mermaid flowchart"
  ],
  "readers": [
    "General reader",
    "Software engineer",
    "Auditor",
    "Product owner",
    "Researcher"
  ],
  "depths": [
    "Brief",
    "Standard",
    "Detailed"
  ],
  "includes": [
    "Links",
    "Our readings",
    "Limits",
    "Test ideas"
  ],
  "attachLabels": [
    "No case",
    "Journal entries",
    "Payment retry",
    "Reading path",
    "Comparison",
    "Claim under review"
  ]
}
