// SPDX-License-Identifier: MPL-2.0
// Editorial material for local, fictional implementation exercises.
export const domains = [
  "Money",
  "Approvals",
  "Entities"
]

export const units = [
  [
    "€10.00",
    "€10.01",
    "€9.99"
  ],
  [
    "Same person",
    "New person",
    "No new vote"
  ],
  [
    "Older · v2",
    "Current · v3",
    "Future · v4"
  ]
]

export const amounts = [
  1000,
  1001,
  999
]

export const examples = [
  {
    "title": "One cent.",
    "emphasis": "Three accounts.",
    "hero": "trays",
    "question": "A payment must reach three accounts. Can your adapter split it without losing a cent?",
    "rule": "Split equally in whole cents. Give any extra cents to A, then B, in that order.",
    "input": "Choose an amount.",
    "implementations": [
      "By contract",
      "Drops cents",
      "Reverse priority"
    ],
    "principle": "Preserve both the total and recipient order.",
    "adapter": "Pass integer cents and the ordered recipients. Compare the returned amounts before formatting."
  },
  {
    "title": "Two votes.",
    "emphasis": "One reviewer?",
    "hero": "sign",
    "question": "Alice already signed off. Which second action should release this payment?",
    "rule": "Require two distinct people. Ignore repeat approvals and keep the original vote.",
    "input": "Who acts next?",
    "implementations": [
      "By contract",
      "Counts events",
      "Loses first vote"
    ],
    "principle": "Count distinct reviewers before releasing a payment.",
    "adapter": "Map a stable reviewer identity and the prior decision set. Check the release flag and vote count."
  },
  {
    "title": "A new name.",
    "emphasis": "An old record.",
    "hero": "index",
    "question": "A supplier is saved at version 3. Can an edit from another copy overwrite it?",
    "rule": "Only accept a write against version 3. A successful write increments it once. Otherwise preserve the old record.",
    "input": "Choose the edit version.",
    "implementations": [
      "By contract",
      "Always writes",
      "Skips increment"
    ],
    "principle": "Keep rejected edits out of the stored record.",
    "adapter": "Supply the expected version with the proposed name. Compare the outcome and the stored version after the write."
  }
]

export const layers = [
  [
    "CoreDoc",
    "research",
    "What must hold?"
  ],
  [
    "Specification",
    "postings",
    "What is the exact contract?"
  ],
  [
    "Acceptance",
    "scales",
    "How can we prove it?"
  ],
  [
    "Adapter",
    "compare",
    "Where could it change?"
  ]
]

export const checklist = [
  [
    "Pin the source",
    "Record the version and read the relevant CoreDoc principle, specification and acceptance case together. Stop at a contradiction and document it."
  ],
  [
    "Define the adapter boundary",
    "Map input, output and portable errors. Keep your framework, database and internal exception names behind the adapter."
  ],
  [
    "Capture state before and after",
    "Check both accepted changes and rejected attempts. Compare the returned decision and any persisted effects separately."
  ],
  [
    "Test determinism",
    "Run the same input from the same starting state twice. Compare every field. Change one input and repeat."
  ],
  [
    "Verify against the project",
    "Use the commands documented for your checkout. Record versions, command, status and the first difference. A simulation here cannot certify an implementation."
  ]
]

export const labels = [
  [
    "Divide",
    "Assign",
    "Verify"
  ],
  [
    "First vote",
    "Identity",
    "Release"
  ],
  [
    "Read",
    "Compare",
    "Write"
  ]
]

export const coords = [
  [
    [
      73,
      51
    ],
    [
      28,
      58
    ],
    [
      49,
      79
    ]
  ],
  [
    [
      40,
      75
    ],
    [
      61,
      37
    ],
    [
      72,
      70
    ]
  ],
  [
    [
      43,
      27
    ],
    [
      80,
      79
    ],
    [
      57,
      53
    ]
  ]
]

export const detail = [
  [
    "Start with whole cents. Divide the total by three and give everyone the whole part.",
    "After that first pass, give the next cent to A, then B, until no remainder is left.",
    "Compare each share and then add them up. A correct total can conceal a wrong recipient."
  ],
  [
    "Alice’s first approval is already on file. The next event may come from the same person.",
    "Count distinct reviewers. Repeating Alice’s action cannot add another vote.",
    "Check both the saved votes and the release decision. A payment must stay pending with one reviewer."
  ],
  [
    "The stored record is North at version 3. Treat this as the state before each independent attempt.",
    "Compare the submitted version with 3. A future version is just as much a mismatch as an old one.",
    "Read the record again. A rejection must leave both the old name and version intact."
  ]
]

export const bios = [
  [
    "Uses the declared order for every extra cent.",
    "Rounds each share down and stops there.",
    "Starts with the last recipient instead of the first."
  ],
  [
    "Keeps one vote for each reviewer.",
    "Counts every approval event.",
    "Rebuilds the decision from the latest event alone."
  ],
  [
    "Checks the version and advances it after a write.",
    "Writes even when the version differs.",
    "Updates the name but keeps the old version."
  ]
]

export const gallery = [
  {
    "key": "register",
    "title": "A paper trail",
    "caption": "A count of receipts alone cannot establish how many distinct people signed.",
    "section": "lab",
    "image": "article-index/register",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "journal",
    "title": "A change in the record",
    "caption": "Read the name and version after the operation.",
    "section": "lab",
    "image": "specifications/record",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "balances",
    "title": "An extra cent",
    "caption": "Compare each share before relying on the total.",
    "section": "lab",
    "image": "evidence/balances",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "edit",
    "title": "A working draft",
    "caption": "Mark the smallest behavior your team wants to implement.",
    "section": "guide",
    "image": "contributing/edit",
    "width": 1752,
    "height": 897,
    "small": true
  },
  {
    "key": "trays",
    "title": "The unassigned cent",
    "caption": "Three trays share a payment. The order of the recipients decides where the next cent goes.",
    "section": "case",
    "image": "implementation/trays",
    "width": 1536,
    "height": 1024,
    "small": true
  },
  {
    "key": "sign",
    "title": "The second signature",
    "caption": "Two decisions may still come from the same person.",
    "section": "case",
    "image": "implementation/sign",
    "width": 1536,
    "height": 1024,
    "small": true
  },
  {
    "key": "index",
    "title": "A record of change",
    "caption": "The last accepted version is the starting point for the next update.",
    "section": "case",
    "image": "implementation/index",
    "width": 1536,
    "height": 1024,
    "small": true
  },
  {
    "key": "research",
    "title": "Read the principle",
    "caption": "Start with the behavior that matters to a reader.",
    "section": "chain",
    "image": "home/research",
    "width": 768,
    "height": 512,
    "small": false
  },
  {
    "key": "postings",
    "title": "Spell out the contract",
    "caption": "Describe precisely what travels in and what must come back.",
    "section": "chain",
    "image": "evidence/postings",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "scales",
    "title": "Check the outcome",
    "caption": "A balanced total is only one possible assertion.",
    "section": "chain",
    "image": "evidence/scales",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "compare",
    "title": "Inspect the adapter",
    "caption": "Check the same result in the receiving system.",
    "section": "chain",
    "image": "search/compare",
    "width": 660,
    "height": 440,
    "small": false
  },
  {
    "key": "investigate",
    "title": "The first difference",
    "caption": "Put the expected and observed records side by side.",
    "section": "draft",
    "image": "article-index/investigate",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "type",
    "title": "Keep the evidence",
    "caption": "Record inputs, version and the first meaningful difference.",
    "section": "draft",
    "image": "about/typewriter",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "desk",
    "title": "Bring a question",
    "caption": "Choose the context before you share it with another tool.",
    "section": "ask",
    "image": "architecture/research",
    "width": 768,
    "height": 512,
    "small": true
  }
]

export const ai = {
  "languages": [
    "English",
    "Português (Brasil)",
    "Deutsch",
    "Español",
    "Français"
  ],
  "audiences": [
    "General reader",
    "Software engineer",
    "Auditor",
    "Product owner",
    "QA engineer",
    "Technical lead"
  ],
  "formats": [
    "Short explanation",
    "Evidence table",
    "Given / When / Then",
    "Review checklist",
    "Pseudocode",
    "Issue report",
    "JSON test data",
    "Markdown notes"
  ],
  "depthNames": [
    "Brief",
    "Standard",
    "Detailed"
  ],
  "stacks": [
    "Language-neutral",
    "TypeScript",
    "Java",
    "Go",
    "Python",
    "COBOL",
    "C#",
    "PHP",
    "Rust",
    "Kotlin"
  ],
  "groups": [
    [
      "Learn",
      [
        2,
        1,
        5,
        20
      ]
    ],
    [
      "Compare",
      [
        3,
        4,
        9,
        13
      ]
    ],
    [
      "Build",
      [
        6,
        7,
        14,
        18
      ]
    ],
    [
      "Verify",
      [
        8,
        16,
        17,
        24
      ]
    ],
    [
      "Discuss",
      [
        11,
        19,
        21,
        23
      ]
    ],
    [
      "Explore",
      [
        10,
        15,
        22,
        12
      ]
    ]
  ],
  "tasks": [
    {
      "id": 1,
      "title": "Plan a first implementation",
      "instruction": "Plan the smallest implementation of this example. Separate policy, portable outputs and local design choices.",
      "group": "Learn",
      "output": "Review checklist",
      "selectedCase": true,
      "layer": true,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 2,
      "title": "Explain the selected example",
      "instruction": "Explain the decision to a teammate with each input and expected field. Identify what the example leaves open.",
      "group": "Learn",
      "output": "Short explanation",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 3,
      "title": "Compare all inputs",
      "instruction": "Compare all supplied inputs. What behavior can a single passing case conceal?",
      "group": "Compare",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": true,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 4,
      "title": "Compare domains",
      "instruction": "Compare the three domains. Which checks transfer across them? Keep their policy choices separate.",
      "group": "Compare",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": true,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 5,
      "title": "Trace rule to adapter",
      "instruction": "Trace the example through all four layers. Focus on the selected layer and point out which source would settle an ambiguity.",
      "group": "Learn",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": true,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 6,
      "title": "Map a boundary",
      "instruction": "Map fields, state transitions and error handling at the adapter boundary. Give language-neutral pseudocode and a minimal test double.",
      "group": "Build",
      "output": "Pseudocode",
      "selectedCase": true,
      "layer": true,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 7,
      "title": "Draft acceptance cases",
      "instruction": "Write one positive case, one boundary and one counterexample. Include initial state, action and precise expected output. Mark any new assumptions.",
      "group": "Build",
      "output": "Given / When / Then",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 8,
      "title": "Diagnose this result",
      "instruction": "Check the simulated comparison. Identify the first differing field, or explain why a match is inconclusive. Suggest a discriminating input.",
      "group": "Verify",
      "output": "Short explanation",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": true,
      "checklist": false,
      "manual": false
    },
    {
      "id": 9,
      "title": "Compare three implementations",
      "instruction": "Compare the three simulated adapters field by field. Find a supplied input that distinguishes their behaviors.",
      "group": "Compare",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": true,
      "checklist": false,
      "manual": false
    },
    {
      "id": 10,
      "title": "Find a missing edge case",
      "instruction": "Propose a missing edge case and a regression test. Label any behavior requiring an explicit policy decision.",
      "group": "Explore",
      "output": "Given / When / Then",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 11,
      "title": "Plan a verification run",
      "instruction": "Prepare a local verification checklist. Ask for the actual repository version and available scripts before giving commands.",
      "group": "Discuss",
      "output": "Review checklist",
      "selectedCase": true,
      "layer": true,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 12,
      "title": "Ask my own question",
      "instruction": "Answer my question using the context supplied. Ask for missing information.",
      "group": "Explore",
      "output": "Short explanation",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 13,
      "title": "Contrast two implementations",
      "instruction": "Contrast only the two selected implementations against the expected result. Identify the first decision where they differ. If they agree on this input, try a supplied alternative.",
      "group": "Compare",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": true,
      "simulations": true,
      "checklist": false,
      "manual": false
    },
    {
      "id": 14,
      "title": "Build a regression suite",
      "instruction": "Use the supplied matrix to draft a compact regression suite. State the expected fields per input and which simulated defect each case can expose.",
      "group": "Build",
      "output": "Given / When / Then",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": true,
      "simulations": true,
      "checklist": false,
      "manual": false
    },
    {
      "id": 15,
      "title": "Review my result",
      "instruction": "Review the manually entered observation against the expected fields. Separate what is known from hypotheses about the cause. Suggest a single follow-up test.",
      "group": "Explore",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 16,
      "title": "Test the stored state",
      "instruction": "Describe the state before and after the operation, including rejected changes or repeated actions when applicable. Identify state that cannot be inferred.",
      "group": "Verify",
      "output": "Given / When / Then",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 17,
      "title": "Find a misleading match",
      "instruction": "Identify an input for which different strategies agree, then show a discriminating input if available. Explain why one matching test is weak evidence.",
      "group": "Verify",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": true,
      "simulations": true,
      "checklist": false,
      "manual": false
    },
    {
      "id": 18,
      "title": "Trace a field across layers",
      "instruction": "Choose a field and trace its meaning from principle to contract, acceptance and adapter. Flag any ambiguity and propose one precise assertion.",
      "group": "Build",
      "output": "Evidence table",
      "selectedCase": true,
      "layer": true,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 19,
      "title": "Prepare an implementation review",
      "instruction": "Prepare a review agenda for an implementation team. Cover inputs, failure semantics, ordering, state and acceptance evidence where relevant.",
      "group": "Discuss",
      "output": "Review checklist",
      "selectedCase": true,
      "layer": true,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 20,
      "title": "Translate the rule for product",
      "instruction": "Explain the rule in everyday terms using the selected input. Give a short example a product owner could use to clarify policy.",
      "group": "Learn",
      "output": "Short explanation",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 21,
      "title": "Write a bug report",
      "instruction": "Draft a reproducible issue from this simulation only. Include inputs, expected and observed behavior, unknowns and evidence needed. If everything matches, say so and avoid asserting a defect.",
      "group": "Discuss",
      "output": "Issue report",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": true,
      "checklist": false,
      "manual": false
    },
    {
      "id": 22,
      "title": "Question the sample rule",
      "instruction": "Challenge the assumptions of the sample contract. Propose a defensible alternative, give a case that separates them and explain who should decide.",
      "group": "Explore",
      "output": "Short explanation",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    },
    {
      "id": 23,
      "title": "Review my checklist",
      "instruction": "Use the self-reported checklist to prioritize open questions. Separate unverified claims from work marked complete by the reader.",
      "group": "Discuss",
      "output": "Review checklist",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": true,
      "manual": false
    },
    {
      "id": 24,
      "title": "Design an independent check",
      "instruction": "Design an independent check for this example. Avoid reusing the algorithm under test. Explain what evidence would falsify your result.",
      "group": "Verify",
      "output": "Given / When / Then",
      "selectedCase": true,
      "layer": false,
      "comparisonSet": false,
      "simulations": false,
      "checklist": false,
      "manual": false
    }
  ]
}
