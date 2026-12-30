// SPDX-License-Identifier: MPL-2.0
// Editorial text and illustration references for the fictional contribution exercises.
export const original = "Split the amount equally between three recipients."

export const amounts = [
  1000,
  1001,
  999
]

export const rules = [
  "A first",
  "C first",
  "Drop cents"
]

export const paths = [
  {
    "title": "Share experience",
    "name": "Experience",
    "art": "interview",
    "lead": "I saw this happen at work.",
    "copy": "Describe a decision someone had to make. Keep names and internal records out of the story.",
    "out": "A field note",
    "dest": "Network",
    "href": "network.html",
    "why": "Separate what happened from what you think caused it.",
    "offer": "Offer an anonymized account and ask about permission and attribution before sharing more.",
    "ai": 1
  },
  {
    "title": "Bring evidence",
    "name": "Evidence",
    "art": "research",
    "lead": "I found a source worth reading.",
    "copy": "Point to a passage, a version or an example. Say what it explains and where it stops.",
    "out": "A source note",
    "dest": "Discussions",
    "href": "https://github.com/willgittens/FinKore/discussions",
    "why": "Include an exact reference, the observation and a limitation.",
    "offer": "Check for an existing discussion. Link to a public source and state the version or date.",
    "ai": 2
  },
  {
    "title": "Clarify a rule",
    "name": "Wording",
    "art": "investigate",
    "lead": "I can read this two ways.",
    "copy": "Put the two readings side by side. Propose a sentence that would make the choice explicit.",
    "out": "A wording proposal",
    "dest": "Repository",
    "href": "https://github.com/willgittens/FinKore",
    "why": "Distinguish a clarification from a change in behavior.",
    "offer": "Find the maintained source and discuss a change of meaning before editing the text.",
    "ai": 3
  },
  {
    "title": "Propose a case",
    "name": "Test case",
    "art": "postings",
    "lead": "I can reproduce an exception.",
    "copy": "Give the smallest input that exposes a difference. Show what should happen and why.",
    "out": "A portable test",
    "dest": "Repository",
    "href": "https://github.com/willgittens/FinKore",
    "why": "Record the input, the expected result and the assumption being tested.",
    "offer": "Locate nearby acceptance cases and check for a duplicate. Confirm the rule before proposing a new expectation.",
    "ai": 4
  }
]

export const layers = [
  [
    "CoreDoc",
    "journal",
    "Name the principle",
    "The sum of all shares should equal the amount that was split.",
    "What stays true even if we change the order?"
  ],
  [
    "Specification",
    "balances",
    "Describe the choice",
    "Divide in whole cents. Assign remaining cents one at a time using a declared order.",
    "Which order is part of the agreement?"
  ],
  [
    "Conformance",
    "register",
    "Write an example",
    "Record the input amount, order and each expected share. Include a split with no remainder.",
    "Would this test catch a swap between recipients?"
  ],
  [
    "Implementation",
    "compare",
    "Check the behavior",
    "Run the same example against an implementation. Compare every recipient and the total.",
    "What did the implementation actually return?"
  ]
]

export const labels = [
  "Total preserved",
  "Shares within one cent",
  "Each recipient matches"
]

export const checksNames = [
  "The sum of A, B and C equals the original amount.",
  "The largest share exceeds the smallest by no more than one cent.",
  "Every share matches the allocation under the agreed order."
]

export const examples = [
  [
    "What did you observe?",
    "Which record helped you decide?",
    "What could another team check?"
  ],
  [
    "Which version or passage?",
    "What does it support?",
    "Where does the claim stop?"
  ],
  [
    "What can be read two ways?",
    "Which policy needs confirmation?",
    "Would the new wording change behavior?"
  ],
  [
    "What is the smallest input?",
    "What outcome did you expect?",
    "Which check exposes the difference?"
  ]
]

export const checklist = [
  [
    "Find the maintained source",
    "Start with the contribution guide in the repository. Search for the exact sentence or case. Check whether the file is a generated reader and trace it back to its maintained source."
  ],
  [
    "Discuss the proposed change",
    "Check the existing issues and discussions for related work. Separate wording changes from changes in behavior. For a new expectation, include an example and its assumptions."
  ],
  [
    "Regenerate affected readers",
    "For Learn text and reader templates, run npm run website:build. For CSS, assets or selected evidence exports, follow the website maintenance guide and use npm run learn:build. Review the diff."
  ],
  [
    "Verify the result",
    "Check the supported Node version, install locked dependencies with npm ci --no-audit and run npm run verify. Record what you ran, the result and anything left untested."
  ],
  [
    "Check the sharing policy",
    "Read the current license and contribution terms in the repository. Confirm your right to share the material. Remove identifiers and use synthetic examples."
  ]
]

export const partNames = [
  "Current note",
  "Test bench",
  "Four layers",
  "Manual checklist"
]

export const discuss = "https://github.com/willgittens/FinKore/discussions"

export const repo = "https://github.com/willgittens/FinKore"

export const gallery = [
  {
    "key": "edit",
    "title": "A note in the margin",
    "caption": "Which sentence would you change after reading it twice?",
    "section": "invite",
    "image": "contributing/edit",
    "width": 1752,
    "height": 897,
    "small": false
  },
  {
    "key": "coin",
    "title": "The remaining cent",
    "caption": "All three shares can look reasonable while the sum is still short.",
    "section": "case",
    "image": "contributing/coin",
    "width": 1536,
    "height": 1024,
    "small": false
  },
  {
    "key": "interview",
    "title": "A conversation about practice",
    "caption": "Anonymize the situation before writing it down.",
    "section": "ways",
    "image": "about/interview",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "research",
    "title": "Read the source",
    "caption": "Look for the exact passage and describe the limits of the claim.",
    "section": "ways",
    "image": "home/research",
    "width": 768,
    "height": 512,
    "small": false
  },
  {
    "key": "investigate",
    "title": "Clarify the wording",
    "caption": "Show which two readings might lead to different results.",
    "section": "ways",
    "image": "article-index/investigate",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "postings",
    "title": "One observable test",
    "caption": "Change one input and write down what must stay true.",
    "section": "ways",
    "image": "evidence/postings",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "journal",
    "title": "A principle in plain words",
    "caption": "Start with the behavior a reader should be able to rely on.",
    "section": "chain",
    "image": "specifications/record",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "balances",
    "title": "An explicit decision",
    "caption": "Specify how leftover cents are assigned.",
    "section": "chain",
    "image": "evidence/balances",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "register",
    "title": "A portable example",
    "caption": "Capture inputs and expected results without tying the case to one language.",
    "section": "chain",
    "image": "article-index/register",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "compare",
    "title": "Compare the output",
    "caption": "Match each share to its recipient before checking the sum.",
    "section": "chain",
    "image": "search/compare",
    "width": 660,
    "height": 440,
    "small": false
  },
  {
    "key": "type",
    "title": "A first draft",
    "caption": "State one observation, its scope and a next step.",
    "section": "draft",
    "image": "about/typewriter",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "desk",
    "title": "Independent reading",
    "caption": "Check any suggestion from your AI against the source.",
    "section": "ask",
    "image": "architecture/research",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "envelopes",
    "title": "Three recipients",
    "caption": "A real allocation policy needs a documented order.",
    "section": "guide",
    "image": "article-index/envelopes",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "inspect",
    "title": "What the total hides",
    "caption": "Two equal totals can describe different payments. Look at each recipient to tell them apart.",
    "section": "lab",
    "image": "contributing/inspect",
    "width": 1536,
    "height": 1024,
    "small": false
  }
]

export const ai = {
  "groups": [
    "Get started",
    "Experiment",
    "Investigate",
    "Write",
    "Review"
  ],
  "groupsTasks": [
    [
      1,
      2,
      9,
      20
    ],
    [
      6,
      13,
      7,
      14
    ],
    [
      15,
      19,
      3,
      8
    ],
    [
      4,
      5,
      18,
      12
    ],
    [
      10,
      16,
      17,
      11
    ]
  ],
  "languages": [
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
    "Interview guide",
    "Contribution outline",
    "Pull request description"
  ],
  "audiences": [
    "General reader",
    "Software engineer",
    "Auditor",
    "Product owner",
    "Maintainer"
  ],
  "depthNames": [
    "Brief",
    "Standard",
    "Detailed"
  ],
  "tasks": [
    {
      "id": 1,
      "task": "Find a first contribution",
      "instruction": "Ask what I noticed, then recommend one small contribution and explain how to start. Do not assume I am a developer.",
      "group": "Get started",
      "defaultFormat": "Contribution outline",
      "includeCase": false,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": true
    },
    {
      "id": 2,
      "task": "Prepare a field note",
      "instruction": "Ask for a fictionalized operational observation. Suggest a short field note separating what happened, the inference and the open question. Never request customer data.",
      "group": "Get started",
      "defaultFormat": "Contribution outline",
      "includeCase": false,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 3,
      "task": "Check a source",
      "instruction": "Help me assess a source. Ask for the exact public passage and version if absent. Distinguish support, limitations and unsupported claims. Do not invent references.",
      "group": "Investigate",
      "defaultFormat": "Evidence table",
      "includeCase": false,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 4,
      "task": "Clarify the wording",
      "instruction": "Find ambiguity in the sample wording. Offer a clearer sentence and identify any behavior change that would need a separate decision.",
      "group": "Write",
      "defaultFormat": "Short explanation",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 5,
      "task": "Propose a test",
      "instruction": "Turn this example into a language-neutral acceptance test. Include exact integer cents and one counterexample. Label policy choices explicitly.",
      "group": "Write",
      "defaultFormat": "Given / When / Then",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": true,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 6,
      "task": "Explain the split",
      "instruction": "Explain how the split works and what the sum alone cannot establish. State who receives any extra cents and check the arithmetic.",
      "group": "Experiment",
      "defaultFormat": "Short explanation",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 7,
      "task": "Compare methods",
      "instruction": "Compare these three fictional allocation methods by recipient and by total. Explain what happens when the remainder is zero. Do not infer the actual project policy.",
      "group": "Experiment",
      "defaultFormat": "Evidence table",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 8,
      "task": "Trace a change",
      "instruction": "Trace this change across the four layers with emphasis on my selected layer. Distinguish the question each layer answers and what evidence would be required.",
      "group": "Investigate",
      "defaultFormat": "Evidence table",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": false,
      "useChain": true,
      "useWays": false
    },
    {
      "id": 9,
      "task": "Compare formats",
      "instruction": "Show how the same observation could become four contribution formats. Suggest the smallest useful first step.",
      "group": "Get started",
      "defaultFormat": "Evidence table",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": true
    },
    {
      "id": 10,
      "task": "Review my draft",
      "instruction": "Review the attached draft for clarity, sensitive details, unverifiable claims and scope. Suggest one concise revision. Do not quote personal identifiers or guarantee anonymity.",
      "group": "Review",
      "defaultFormat": "Review checklist",
      "includeCase": false,
      "includeDraft": true,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 11,
      "task": "Plan verification",
      "instruction": "Prepare a verification plan for the selected contribution. Separate maintained sources, generated output, tests and review. Ask for the current project guide before suggesting exact commands or paths.",
      "group": "Review",
      "defaultFormat": "Review checklist",
      "includeCase": false,
      "includeDraft": false,
      "includeBench": false,
      "useChain": true,
      "useWays": false
    },
    {
      "id": 12,
      "task": "Ask my own question",
      "instruction": "Answer my question using only the supplied context. Make uncertainty explicit.",
      "group": "Write",
      "defaultFormat": "Short explanation",
      "includeCase": false,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 13,
      "task": "Inspect an envelope",
      "instruction": "Explain the selected share in integer cents. Compare that recipient across the three methods and show the effect of the order.",
      "group": "Experiment",
      "defaultFormat": "Short explanation",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 14,
      "task": "Challenge the checks",
      "instruction": "Check the exercise independently. List the checks that ran and any missing check. Show a result that could pass a total-only test while paying the wrong person.",
      "group": "Experiment",
      "defaultFormat": "Evidence table",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": true,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 15,
      "task": "Find a counterexample",
      "instruction": "Find the smallest distinct positive amount that exposes a difference under these methods. Show a control with no remainder. Recalculate both from scratch.",
      "group": "Investigate",
      "defaultFormat": "Given / When / Then",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": true,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 16,
      "task": "Check privacy",
      "instruction": "Review the attached text for private or identifying details without repeating them. Recommend fictional substitutes. This cannot guarantee anonymity.",
      "group": "Review",
      "defaultFormat": "Review checklist",
      "includeCase": false,
      "includeDraft": true,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 17,
      "task": "Compare my notes",
      "instruction": "Read the selected notes together. Identify shared assumptions, contradictions and missing evidence. Keep individual notes separate and cite their labels.",
      "group": "Review",
      "defaultFormat": "Evidence table",
      "includeCase": false,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 18,
      "task": "Draft a pull request",
      "instruction": "Prepare a short pull request proposal treating the example as a proposed change, subject to review. Include motivation, scope, candidate changes, tests still to run and open decisions. Never claim any files were edited.",
      "group": "Write",
      "defaultFormat": "Pull request description",
      "includeCase": false,
      "includeDraft": true,
      "includeBench": true,
      "useChain": true,
      "useWays": false
    },
    {
      "id": 19,
      "task": "Challenge the policy",
      "instruction": "Challenge the assumed order. Propose a competing interpretation and ask which evidence would justify choosing between the two.",
      "group": "Investigate",
      "defaultFormat": "Short explanation",
      "includeCase": true,
      "includeDraft": false,
      "includeBench": true,
      "useChain": false,
      "useWays": false
    },
    {
      "id": 20,
      "task": "Choose my next step",
      "instruction": "Suggest one small next step for this contribution. Distinguish a conversation from a proposed change and list what I should confirm before sharing.",
      "group": "Get started",
      "defaultFormat": "Contribution outline",
      "includeCase": false,
      "includeDraft": false,
      "includeBench": false,
      "useChain": false,
      "useWays": true
    }
  ]
}
