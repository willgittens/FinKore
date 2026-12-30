// SPDX-License-Identifier: MPL-2.0
// Editorial copy and fictional scenarios for the Expert Reviewer Program.
export const reportTitle = "What banking operations teach us about financial control"

export const reportURL = "https://finkore.dev/review-001-vandeir-silva.html"

export const paraphrase = [
  "An investigator needs to connect a correction to its original accounting entry.",
  "A reviewer needs to identify who requested the adjustment and who authorized it."
]

export const discuss = "https://github.com/willgittens/FinKore/discussions"

export const topics = [
  "Reconciliation",
  "Approvals",
  "Payments"
]

export const cases = [
  {
    "title": "The total is right.<br> <em>What went wrong?</em>",
    "art": "joint",
    "text": "Two entries are €70 each. A clerk takes €7 off the wrong one. The total is still €133. Which record would help you spot the mistake?",
    "q": "What would you ask for first?",
    "options": [
      "The final balance",
      "The adjustment slip",
      "The approver’s name"
    ],
    "feedback": [
      "The balance is €133 either way. You still need a reference to the original entry.",
      "Look at the entry ID on the slip. Compare it with the ID on the posting to see where the €7 went.",
      "A name helps explain responsibility. It cannot tell you which entry changed."
    ],
    "point": "A correct total can hide a correction on the wrong entry.",
    "ask": "Can we match the requested entry ID to the one actually posted?",
    "test": "Request entry 184, then post against 185. Both entries start at €70. The mismatch should be visible even when the total is €133.",
    "limit": "The balance alone cannot identify the affected entry.",
    "ref": "er-0001-f06"
  },
  {
    "title": "One signature.<br> <em>In time?</em>",
    "art": "clock",
    "text": "A supervisor signs at 10:00. In this example, the mandate expires at 10:00. What would let you check whether the decision was in time?",
    "q": "Which evidence would you keep?",
    "options": [
      "The signature",
      "The final status",
      "The mandate and time"
    ],
    "feedback": [
      "The signature identifies the person. The time limit is a separate question.",
      "Approved records an outcome. You still need to check the policy at decision time.",
      "Check the recorded decision against the applicable mandate. This example requires approval before 10:00."
    ],
    "point": "The signature identifies the person who approved the change.",
    "ask": "Which mandate was in force at the instant of approval?",
    "test": "Keep the approver fixed. Move the decision from 09:59 to 10:00 under a strict before-10:00 rule. The latter is outside the mandate.",
    "limit": "A name alone cannot establish authority at the time.",
    "ref": "er-0001-f09"
  },
  {
    "title": "Receipt in hand.<br> <em>Money missing?</em>",
    "art": "handoff",
    "text": "A customer walks out with a receipt. The account shows a debit. The recipient cannot find the money. How far can you trace this payment?",
    "q": "What would you check next?",
    "options": [
      "The printed receipt",
      "The outgoing debit",
      "The receiving record"
    ],
    "feedback": [
      "A receipt shows what happened at the counter. Ask for the recipient’s matching reference.",
      "The debit shows money left the account. It cannot confirm credit at the other end.",
      "Check the recipient, amount and reference together. A credit with a different reference could belong to another payment."
    ],
    "point": "A customer has a receipt but the receiving record is missing.",
    "ask": "What would connect this instruction to a credit at the destination?",
    "test": "Keep the amount fixed and change only the receiving reference. The original payment should remain unresolved.",
    "limit": "A debit does not establish that the intended recipient was credited.",
    "ref": ""
  }
]

export const paths = [
  {
    "title": "Ask a question",
    "art": "interview",
    "label": "Question",
    "copy": "Start with a decision you once had to make. Which fact would have changed your mind?",
    "out": "One question for a discussion",
    "why": "Give the reader a situation and name the missing piece of evidence.",
    "cta": "Draft a question"
  },
  {
    "title": "Review a finding",
    "art": "investigate",
    "label": "Review",
    "copy": "Read a claim through the lens of your work. Point out where its conclusion stops.",
    "out": "A short review with a scope limit",
    "why": "Separate what the record shows from what the reader may be tempted to assume.",
    "cta": "Draft a review"
  },
  {
    "title": "Propose a test",
    "art": "postings",
    "label": "Test case",
    "copy": "Change a single detail. Describe what a reliable system should do differently.",
    "out": "A reproducible example",
    "why": "Keep the starting conditions fixed and explain which outcome you would inspect.",
    "cta": "Draft a test"
  }
]

export const perspectives = [
  "Operations",
  "Engineering",
  "Audit",
  "Product",
  "Other"
]

export const settings = [
  1,
  1,
  2
]

export const annotations = [
  [
    "The total",
    "The entry ID",
    "Who signed?"
  ],
  [
    "Signature",
    "Recorded status",
    "Time limit"
  ],
  [
    "Receipt",
    "Debit",
    "Credit?"
  ]
]

export const positions = [
  [
    [
      38,
      70
    ],
    [
      67,
      40
    ],
    [
      56,
      37
    ]
  ],
  [
    [
      63,
      62
    ],
    [
      37,
      75
    ],
    [
      18,
      33
    ]
  ],
  [
    [
      56,
      34
    ],
    [
      42,
      72
    ],
    [
      80,
      72
    ]
  ]
]

export const gallery = [
  {
    "key": "joint",
    "title": "Comparing the records",
    "caption": "Two people compare the posting slip to a ledger. Which record connects them?",
    "section": "case",
    "image": "reviewer-program/joint"
  },
  {
    "key": "human",
    "title": "A second look",
    "caption": "An illustrative reconciliation desk, seen from the reviewer’s side.",
    "section": "invite",
    "image": "review-report/human"
  },
  {
    "key": "clock",
    "title": "Which mandate applied?",
    "caption": "A name and a timestamp answer different questions.",
    "section": "case",
    "image": "expert-reviews/clock"
  },
  {
    "key": "handoff",
    "title": "At the counter",
    "caption": "A receipt passes to the customer. The destination still has to confirm the payment.",
    "section": "case",
    "image": "expert-reviews/handoff"
  },
  {
    "key": "interview",
    "title": "A conversation about practice",
    "caption": "An example from your field can start a useful discussion.",
    "section": "ways",
    "image": "about/interview"
  },
  {
    "key": "investigate",
    "title": "A closer reading",
    "caption": "A reviewer can isolate the part of a finding that needs more evidence.",
    "section": "ways",
    "image": "article-index/investigate"
  },
  {
    "key": "postings",
    "title": "Change one condition",
    "caption": "A useful test changes one thing and observes the effect.",
    "section": "ways",
    "image": "evidence/postings"
  },
  {
    "key": "type",
    "title": "A first draft",
    "caption": "Keep only the details another reader needs to understand your question.",
    "section": "draft",
    "image": "about/typewriter"
  },
  {
    "key": "desk",
    "title": "Independent reading",
    "caption": "Prepare a question for your own AI. Check the answer against the original.",
    "section": "ask",
    "image": "architecture/research"
  },
  {
    "key": "compare",
    "title": "The reviewer’s desk",
    "caption": "Separate the observation from the interpretation.",
    "section": "example",
    "image": "search/compare"
  },
  {
    "key": "scales",
    "title": "What you choose to share",
    "caption": "Check the limits of what you can disclose.",
    "section": "send",
    "image": "evidence/scales"
  }
]

export const experiments = [
  {
    "title": "Move the <em>€7 adjustment.</em>",
    "setup": "The request names entry 184. Both entries start at €70. Change only the reference used to post the €7 adjustment.",
    "label": "Post the adjustment to",
    "cols": [
      "Entry 184",
      "Entry 185",
      "Total"
    ],
    "options": [
      "Entry 184",
      "Entry 185",
      "ID missing"
    ],
    "verdict": [
      "The references match.",
      "The wrong entry changed.",
      "The link is missing."
    ],
    "why": [
      "Entry 184 fell to €63. You can trace the change to the requested entry. Authorization is a separate check.",
      "The request says 184, but the posting says 185. The total alone would hide the error.",
      "Only the €7 change in the total is visible. Without an entry link or individual balances, the affected entry remains unknown."
    ]
  },
  {
    "title": "Move the <em>decision time.</em>",
    "setup": "A supervisor has authority from 09:00 until just before 10:00. Both clocks use the same time zone. Keep the signer fixed.",
    "label": "Time of approval",
    "cols": [
      "Valid from",
      "Cutoff",
      "Decision"
    ],
    "options": [
      "09:59",
      "10:00",
      "No time"
    ],
    "verdict": [
      "Inside the time window.",
      "The mandate has expired.",
      "The time is missing."
    ],
    "why": [
      "The signature was recorded a minute before the cutoff. This only tests the time condition.",
      "In this example the cutoff is exclusive. A signature at exactly 10:00 is already too late.",
      "The signature identifies the supervisor. Without a trusted time, you cannot place it inside the mandate."
    ]
  },
  {
    "title": "Trace the <em>receiving record.</em>",
    "setup": "A €70 debit carries reference TX-42. Search the intended account for a credit of €70. Keep the amount and account fixed.",
    "label": "Reference on the credit",
    "cols": [
      "Debit",
      "Credit",
      "Credit ID"
    ],
    "options": [
      "TX-42",
      "TX-43",
      "No credit"
    ],
    "verdict": [
      "A matching credit appears.",
      "The references differ.",
      "The credit is unconfirmed."
    ],
    "why": [
      "The reference, amount and destination agree. This trace alone cannot exclude a second credit.",
      "A €70 credit is visible, but its reference belongs to a different instruction. Keep TX-42 open.",
      "No credit is visible in the records provided. Check timing and coverage before drawing conclusions."
    ]
  }
]

export const ai = {
  "groups": [
    "Get involved",
    "Investigate",
    "Compare",
    "Write"
  ],
  "groupsTasks": [
    [
      0,
      14,
      9,
      15
    ],
    [
      2,
      10,
      12,
      3
    ],
    [
      11,
      8,
      7,
      13
    ],
    [
      1,
      4,
      5,
      6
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
    "Contribution outline"
  ],
  "audiences": [
    "General reader",
    "Software engineer",
    "Auditor",
    "Product owner",
    "Reviewer"
  ],
  "depthNames": [
    "Brief",
    "Standard",
    "Detailed"
  ],
  "tasks": [
    {
      "id": 1,
      "task": "Find my angle",
      "instruction": "Ask about my field of practice. Suggest a starting point for a contribution without assuming credentials or prior experience.",
      "group": "Get involved",
      "defaultFormat": "Contribution outline",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": true
    },
    {
      "id": 2,
      "task": "Shape a question",
      "instruction": "Turn the fictional case into one precise, open question. Name the record needed to answer it.",
      "group": "Write",
      "defaultFormat": "Short explanation",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 3,
      "task": "Assess the evidence",
      "instruction": "Explain what each available record establishes, what remains unproven, and which observation a reviewer could add.",
      "group": "Investigate",
      "defaultFormat": "Evidence table",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 4,
      "task": "Challenge a finding",
      "instruction": "Challenge the editorial paraphrase. Identify one limitation and one verification step. Do not speak for the reviewer.",
      "group": "Investigate",
      "defaultFormat": "Evidence table",
      "includeCase": false,
      "includeAnswer": false,
      "includeRef": true,
      "includeDraft": false,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 5,
      "task": "Design a test",
      "instruction": "Propose a portable test for this scenario with a negative case and an observable outcome. State all assumptions.",
      "group": "Write",
      "defaultFormat": "Given / When / Then",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": true,
      "useRole": false
    },
    {
      "id": 6,
      "task": "Review my draft",
      "instruction": "Review the draft for clarity. Label observations, inferences and unresolved questions. Suggest a shorter version without inventing personal experience.",
      "group": "Write",
      "defaultFormat": "Review checklist",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": true,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 7,
      "task": "Check for sensitive details",
      "instruction": "Identify details that could expose a person or organization. Do not repeat identifiers. Suggest fictional replacements. Do not claim anonymization is guaranteed.",
      "group": "Write",
      "defaultFormat": "Review checklist",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": true,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 8,
      "task": "Compare formats",
      "instruction": "Compare a public question, a scoped review and a test proposal for the same case. Show what each contributes and what is missing.",
      "group": "Compare",
      "defaultFormat": "Evidence table",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 9,
      "task": "Connect two findings",
      "instruction": "Relate the two observations from one report. They are not independent confirmations. Identify where tracing the entry ends and authorization begins.",
      "group": "Compare",
      "defaultFormat": "Evidence table",
      "includeCase": false,
      "includeAnswer": false,
      "includeRef": true,
      "includeDraft": false,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 10,
      "task": "Prepare a conversation",
      "instruction": "Draft three questions to clarify scope, attribution and publication before I decide whether to participate.",
      "group": "Get involved",
      "defaultFormat": "Interview guide",
      "includeCase": false,
      "includeAnswer": false,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": true
    },
    {
      "id": 11,
      "task": "Explain this result",
      "instruction": "Walk through the experiment one step at a time. Explain the observed result and name a fact that would change the conclusion.",
      "group": "Investigate",
      "defaultFormat": "Short explanation",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": true,
      "useRole": false
    },
    {
      "id": 12,
      "task": "Compare cases",
      "instruction": "Compare the selected fictional experiments in a table. For each, identify what the evidence establishes, what remains open and the smallest additional record needed. Explain where the analogy breaks down.",
      "group": "Compare",
      "defaultFormat": "Evidence table",
      "includeCase": false,
      "includeAnswer": false,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": false
    },
    {
      "id": 13,
      "task": "Find an exception",
      "instruction": "Construct a counterexample that exposes an assumption in the experiment. Keep all other inputs fixed. State what could be verified and avoid new normative rules.",
      "group": "Investigate",
      "defaultFormat": "Given / When / Then",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": true,
      "useRole": false
    },
    {
      "id": 14,
      "task": "Connect case to review",
      "instruction": "Compare the case to the selected editorial paraphrase. Mark the overlap, the gaps and any unsupported inference. Do not attribute the fictional case to the reviewer.",
      "group": "Compare",
      "defaultFormat": "Evidence table",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": true,
      "includeDraft": false,
      "includeLab": true,
      "useRole": false
    },
    {
      "id": 15,
      "task": "Plan my contribution",
      "instruction": "Use the chosen professional perspective to sketch a small contribution. Suggest what to prepare, what to withhold, and what to clarify with the team. Avoid assuming that the program has a formal application process.",
      "group": "Get involved",
      "defaultFormat": "Contribution outline",
      "includeCase": false,
      "includeAnswer": false,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": true
    },
    {
      "id": 16,
      "task": "Ask my own question",
      "instruction": "Respond to my question using the attached context. If something is missing, ask for clarification before drawing a conclusion.",
      "group": "Get involved",
      "defaultFormat": "Short explanation",
      "includeCase": true,
      "includeAnswer": true,
      "includeRef": false,
      "includeDraft": false,
      "includeLab": false,
      "useRole": false
    }
  ]
}
