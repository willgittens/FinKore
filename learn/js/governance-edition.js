// SPDX-License-Identifier: MPL-2.0
// Fictional governance exercises and editorial questions. Project records come from the decision log.
export const notice = "Illustrative governance exercise. All roles, proposals and outcomes are fictional. No official decision, vote or release is implied."

export const examples = [
  {
    "topic": "Money",
    "name": "The last cent",
    "art": "trays",
    "headline": "Who gets the last cent?",
    "hook": "Three people share €10. Two systems balance. Only one gives the extra cent to Ana.",
    "proposal": "Give every leftover cent to the first recipient in the request.",
    "reason": "Two teams could produce the same result without knowing each other’s implementation.",
    "evidence": "Ana, Ben and Cam receive €3.34, €3.33 and €3.33. Put Cam first and the same three people get different shares.",
    "limit": "The example shows that order matters. It cannot tell us which recipient deserves priority.",
    "objection": "A client can reorder the request without changing who should be paid. Why should its sorting choice decide where the cent goes?",
    "alternative": "Require an explicit priority order and test the amount paid to each named recipient.",
    "outcome": "Request changes",
    "record": "Keep conservation of the total. Ask for a declared priority rule before adopting a default.",
    "reopen": "Could the request order itself be an agreed part of the contract?",
    "test": "Run both orders with the same declared priority. Compare each recipient as well as the total.",
    "second": "At €9.99 all three shares are €3.33. Would a test with that input reveal the disputed rule?",
    "answer": "No. An exactly divisible total conceals the difference. Keep an uneven split in the review.",
    "id": "01",
    "table": [
      [
        "Order in the request",
        "Ana",
        "Ben",
        "Cam"
      ],
      [
        "Ana first",
        "€3.34",
        "€3.33",
        "€3.33"
      ],
      [
        "Cam first",
        "€3.33",
        "€3.33",
        "€3.34"
      ]
    ],
    "gap": "A written agreement on priority.",
    "source": "https://finkore.dev/governance.html#case-money"
  },
  {
    "topic": "Payments",
    "name": "A second tap",
    "art": "receipts",
    "headline": "Is the second tap a retry?",
    "hook": "A €7 payment completes. The customer misses the receipt, then sends €8 with the same key.",
    "proposal": "Return the original result whenever the payment key is repeated.",
    "reason": "Reusing the receipt could prevent a second transfer after a network interruption.",
    "evidence": "An identical €7 retry can reuse the receipt. An €8 request with that same key has a different amount.",
    "limit": "The example distinguishes two inputs. It does not show how a concurrent request behaves.",
    "objection": "An unchanged key could hide a changed instruction. The customer might believe the €8 payment succeeded.",
    "alternative": "Compare the agreed identity fields. Replay an exact completed request and flag a changed amount for review.",
    "outcome": "Decline as written",
    "record": "Reject a key-only definition. The proposed shortcut would silently treat a changed payment as the original.",
    "reopen": "Which fields must be compared before two requests count as identical?",
    "test": "Repeat the key twice, first with €7 and then with €8. Check both the response and the ledger.",
    "second": "What if the original €7 payment has not finished when the exact retry arrives?",
    "answer": "There may be no final receipt to replay. The pending state needs a separate decision and its own test.",
    "id": "02",
    "table": [
      [
        "Attempt",
        "Key",
        "Amount",
        "Input"
      ],
      [
        "Original",
        "K7",
        "€7",
        "Initial"
      ],
      [
        "Retry",
        "K7",
        "€7",
        "Same"
      ],
      [
        "New amount",
        "K7",
        "€8",
        "Changed"
      ]
    ],
    "gap": "A definition of which fields identify a payment.",
    "source": "https://finkore.dev/governance.html#case-payments"
  },
  {
    "topic": "Approvals",
    "name": "A revised invoice",
    "art": "approval",
    "headline": "Which invoice was approved?",
    "hook": "A reviewer signs an invoice for €70. Someone updates the total to €90 before payment.",
    "proposal": "Bind an approval to the reviewed revision. Require a new decision when the amount changes.",
    "reason": "The amount released should be the amount the reviewer saw.",
    "evidence": "Revision one records €70. Revision two records €90. The only approval refers to revision one.",
    "limit": "The example covers a changed amount. It says nothing about edits to an internal note.",
    "objection": "Requiring another review after every edit could delay payments for harmless corrections.",
    "alternative": "Separate financial changes from metadata edits and document how each affects approval.",
    "outcome": "Accept with limits",
    "record": "Accept the amount-change case in this example. Leave metadata edits open for a separate proposal.",
    "reopen": "Which other fields should invalidate the original decision?",
    "test": "Attempt to release revision two using the decision for revision one. Verify that the €90 release is blocked.",
    "second": "What if the approver clicked before the edit but the confirmation arrived afterward?",
    "answer": "The confirmation still identifies the older revision. Record the timing separately and check the revision used at release.",
    "id": "03",
    "table": [
      [
        "Revision",
        "Total",
        "Approval"
      ],
      [
        "First",
        "€70",
        "Signed"
      ],
      [
        "Second",
        "€90",
        "None recorded"
      ]
    ],
    "gap": "A list of material changes to a revision.",
    "source": "https://finkore.dev/governance.html#case-approvals"
  },
  {
    "topic": "Audit",
    "name": "A corrected entry",
    "art": "edit",
    "headline": "Can a correction erase the past?",
    "hook": "An operator posted €19 instead of €91. The balance is fixed. Can anyone still reconstruct the mistake?",
    "proposal": "Replace a mistaken posting with the corrected amount and keep only the latest value.",
    "reason": "A single line would be easy for the account holder to read.",
    "evidence": "Both a direct edit and a linked correction can leave €91 on the statement. Only the linked example retains the €19 entry.",
    "limit": "A matching closing balance does not show how the correction happened.",
    "objection": "Removing the only record of the first posting prevents an independent reconstruction.",
    "alternative": "Preserve the first entry and link the reversing and replacement entries. Show a simplified statement separately.",
    "outcome": "Decline as written",
    "record": "Decline destructive replacement in this example. Separate the customer view from the underlying history.",
    "reopen": "Could a simpler statement reference a complete, independently retrievable history?",
    "test": "Reconstruct €19, −€19 and €91 from linked records and reconcile the €91 result.",
    "second": "What if the error was found before the transaction was posted?",
    "answer": "A draft may follow a different rule. The change needs to define exactly when a record becomes final.",
    "id": "04",
    "table": [
      [
        "Record",
        "Amount",
        "Running total"
      ],
      [
        "Original",
        "€19",
        "€19"
      ],
      [
        "Reversal",
        "−€19",
        "€0"
      ],
      [
        "Replacement",
        "€91",
        "€91"
      ]
    ],
    "gap": "The point at which a posting becomes final.",
    "source": "https://finkore.dev/governance.html#case-audit"
  },
  {
    "topic": "Workflow",
    "name": "A late cancellation",
    "art": "press",
    "headline": "When is a cancellation too late?",
    "hook": "A customer cancels a transfer as a worker starts settlement. The two events arrive in different orders.",
    "proposal": "Accept a cancellation if the request reached the service before the settlement notification.",
    "reason": "The customer would see one simple deadline based on a visible event.",
    "evidence": "A settlement may complete at 10:01, a cancellation arrive at 10:02 and its settlement notification arrive at 10:03.",
    "limit": "Message order alone cannot establish the transfer’s state at the time of cancellation.",
    "objection": "A delayed notification can make a settled transfer look cancellable.",
    "alternative": "Define the authoritative commitment point and handle later requests separately.",
    "outcome": "Request changes",
    "record": "Ask the author to define the state transition that closes cancellation and distinguish it from a later reversal.",
    "reopen": "Which record establishes the commitment point if the clocks disagree?",
    "test": "Deliver the same notification before and after the cancellation while keeping the committed state fixed.",
    "second": "What if both commands are accepted within the same clock tick?",
    "answer": "A timestamp tie needs a deterministic ordering rule or an authoritative state check. Choose and test the policy explicitly.",
    "id": "05",
    "table": [
      [
        "Event",
        "Time",
        "Source"
      ],
      [
        "Settlement",
        "10:01",
        "Ledger"
      ],
      [
        "Cancellation",
        "10:02",
        "Client request"
      ],
      [
        "Notification",
        "10:03",
        "Delivery log"
      ]
    ],
    "gap": "An authoritative sequence of state transitions.",
    "source": "https://finkore.dev/governance.html#case-workflow"
  }
]

export const phases = [
  "Proposal",
  "Evidence",
  "Objection",
  "Decision"
]

export const parties = [
  "Contributor",
  "Reviewer",
  "Maintainer"
]

export const responsibilities = [
  [
    "Bring a concrete case.",
    "Describe a change, show who it affects and supply an example that someone else can reproduce.",
    "A contribution opens the discussion. It does not settle it."
  ],
  [
    "Look for the exception.",
    "Check the example, test a competing explanation and describe where the proposal stops working.",
    "A review informs the decision. Record dissent even if the change moves forward."
  ],
  [
    "Explain the decision.",
    "In this example, the maintainer records the outcome, the reason and the question that would justify reopening it.",
    "This role is illustrative. Actual authority must come from the project’s governance document."
  ]
]

export const choices = [
  "Accept with limits",
  "Request changes",
  "Decline as written"
]

export const angleNames = [
  "Proposal",
  "Evidence",
  "Objection",
  "Alternative",
  "Outcome",
  "Reopen if"
]

export const grounds = [
  "New evidence",
  "A missed exception",
  "Conflicting decisions",
  "A change in scope"
]

export const guidePoints = {
  "weigh": [
    {
      "label": "Proposal",
      "x": "21%",
      "y": "67%"
    },
    {
      "label": "Evidence",
      "x": "77%",
      "y": "51%"
    },
    {
      "label": "Objection",
      "x": "50%",
      "y": "50%"
    }
  ],
  "table": [
    {
      "label": "Contributor",
      "x": "29%",
      "y": "32%"
    },
    {
      "label": "Reviewer",
      "x": "73%",
      "y": "34%"
    },
    {
      "label": "Maintainer",
      "x": "47%",
      "y": "17%"
    }
  ],
  "drawer": [
    {
      "label": "Original reasoning",
      "x": "40%",
      "y": "75%"
    },
    {
      "label": "New question",
      "x": "51%",
      "y": "38%"
    },
    {
      "label": "Check",
      "x": "63%",
      "y": "32%"
    }
  ]
}

export const gallery = [
  {
    "key": "table",
    "title": "The review table",
    "caption": "A proposal, a challenge and a decision each have a different author.",
    "section": "exhibit",
    "width": 1681,
    "height": 936,
    "small": true,
    "image": "governance/table"
  },
  {
    "key": "weigh",
    "title": "Weighing a change",
    "caption": "Even one cent can expose an assumption in a proposal.",
    "section": "exhibit",
    "width": 1774,
    "height": 887,
    "small": true,
    "image": "governance/weigh"
  },
  {
    "key": "journal",
    "title": "The initial proposal",
    "caption": "Write down the change before discussing its merits.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "specifications/record"
  },
  {
    "key": "investigate",
    "title": "A counterexample",
    "caption": "A single exception can narrow a proposed rule.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "article-index/investigate"
  },
  {
    "key": "interview",
    "title": "A reasoned objection",
    "caption": "Preserve the disagreement alongside the recommendation.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "about/interview"
  },
  {
    "key": "postings",
    "title": "The decision record",
    "caption": "A future reviewer needs the reason as well as the result.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "evidence/postings"
  },
  {
    "key": "trays",
    "title": "The allocation",
    "caption": "Both outcomes conserve the total. The recipient of one cent changes.",
    "section": "lab",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "implementation/trays"
  },
  {
    "key": "receipts",
    "title": "The duplicate receipt",
    "caption": "Two requests can describe a single payment.",
    "section": "lab",
    "width": 1729,
    "height": 910,
    "small": true,
    "image": "roadmap/receipts"
  },
  {
    "key": "approval",
    "title": "The revised invoice",
    "caption": "An approval can depend on the exact revision the reviewer saw.",
    "section": "lab",
    "width": 1774,
    "height": 887,
    "small": true,
    "image": "roadmap/approval"
  },
  {
    "key": "research",
    "title": "Compare the cases",
    "caption": "Look for the specific observation behind each decision.",
    "section": "matrix",
    "width": 768,
    "height": 512,
    "small": false,
    "image": "home/research"
  },
  {
    "key": "desk",
    "title": "A question to take away",
    "caption": "Check the text and share it with your own assistant.",
    "section": "ask",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "architecture/research"
  },
  {
    "key": "drawer",
    "title": "Reopen the record",
    "caption": "A new fact may justify revisiting the scope of a decision.",
    "section": "fork",
    "width": 1683,
    "height": 935,
    "small": true,
    "image": "governance/drawer"
  },
  {
    "key": "books",
    "title": "Five decisions on file",
    "caption": "Read the records together without assuming one is a precedent for the next.",
    "section": "archive",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "release/books"
  },
  {
    "key": "edit",
    "title": "A linked correction",
    "caption": "Can a reader trace both amounts?",
    "section": "lab",
    "width": 1752,
    "height": 897,
    "small": true,
    "image": "contributing/edit"
  },
  {
    "key": "press",
    "title": "The point of commitment",
    "caption": "A notification may arrive after the underlying change.",
    "section": "lab",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "release/press"
  },
  {
    "key": "lens",
    "title": "An observation under review",
    "caption": "Inspect the limits of an example before applying it elsewhere.",
    "section": "exhibit",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "release/lens"
  },
  {
    "key": "balances",
    "title": "An alternative explanation",
    "caption": "Compare outcomes before choosing which differences matter.",
    "section": "matrix",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "evidence/balances"
  }
]

export const ai = {
  "tasks": [
    {
      "fileId": "01",
      "index": 0,
      "title": "Explain this proposal",
      "group": "Understand",
      "instruction": "Explain this change in plain language. Identify who could be affected and what is assumed.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "outcome": false,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": []
    },
    {
      "fileId": "02",
      "index": 1,
      "title": "Map the roles",
      "group": "Understand",
      "instruction": "Compare the three illustrative roles. Explain the difference between advice and authority, and list what the official governance document would need to establish.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": false,
        "roles": true,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "roles"
      ]
    },
    {
      "fileId": "03",
      "index": 2,
      "title": "Check the evidence",
      "group": "Evidence",
      "instruction": "Separate the observation from its interpretation. Identify one missing record and a practical way to check it.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": false,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence"
      ]
    },
    {
      "fileId": "04",
      "index": 3,
      "title": "Challenge the decision",
      "group": "Challenge",
      "instruction": "Present the strongest case against the example outcome. Suggest what could reverse it.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "outcome"
      ]
    },
    {
      "fileId": "05",
      "index": 4,
      "title": "Compare two decisions",
      "group": "Compare",
      "instruction": "Compare only the two supplied records. Contrast their evidence, objections, scope and outcomes.",
      "scope": "Two decisions",
      "fixedScope": true,
      "multiOnly": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome"
      ]
    },
    {
      "fileId": "06",
      "index": 5,
      "title": "Challenge both proposals",
      "group": "Challenge",
      "instruction": "Identify the most consequential assumption in each proposal. Design one boundary case per proposal.",
      "scope": "Two decisions",
      "fixedScope": true,
      "multiOnly": false,
      "output": "Review checklist",
      "include": {
        "evidence": true,
        "outcome": false,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": []
    },
    {
      "fileId": "07",
      "index": 6,
      "title": "Trace the decision process",
      "group": "Understand",
      "instruction": "Reconstruct each step from proposal to outcome. Identify where a revision could return for a second review.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Timeline",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": true,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome"
      ]
    },
    {
      "fileId": "08",
      "index": 7,
      "title": "Explain the outcome",
      "group": "Understand",
      "instruction": "Explain the outcome and its scope. State what remains unresolved.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "outcome"
      ]
    },
    {
      "fileId": "09",
      "index": 8,
      "title": "Find a counterexample",
      "group": "Challenge",
      "instruction": "Construct an input that exposes a weakness in this proposal. Write a language-independent test.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Given / When / Then",
      "include": {
        "evidence": true,
        "outcome": false,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": []
    },
    {
      "fileId": "10",
      "index": 9,
      "title": "Review my recommendation",
      "group": "Reopen",
      "instruction": "Examine my recommendation separately from the sample outcome. Ask one question that could change my view.",
      "scope": "Current case",
      "fixedScope": true,
      "multiOnly": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": true,
        "objectionNotes": false
      },
      "requires": [
        "outcome",
        "recommendation"
      ]
    },
    {
      "fileId": "11",
      "index": 10,
      "title": "Draft an objection",
      "group": "Reopen",
      "instruction": "Draft a respectful objection that names the competing alternative and the evidence needed to reopen the decision. Include my note if provided. Do not send anything.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Review memo",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": []
    },
    {
      "fileId": "12",
      "index": 11,
      "title": "Ask my own question",
      "group": "Share",
      "instruction": "Answer my question strictly from the supplied material. Explain any missing information.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "question"
      ]
    },
    {
      "fileId": "13",
      "index": 12,
      "title": "Find tensions",
      "group": "Challenge",
      "instruction": "Look for inconsistent treatment of comparable facts. For every apparent conflict, explain if a difference in scope resolves it. Cite each case by number.",
      "scope": "Two decisions",
      "fixedScope": false,
      "multiOnly": true,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome"
      ]
    },
    {
      "fileId": "14",
      "index": 13,
      "title": "Compare objections",
      "group": "Evidence",
      "instruction": "Compare the strongest objections, the evidence they rely on and how the response differs across cases.",
      "scope": "Two decisions",
      "fixedScope": false,
      "multiOnly": true,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome"
      ]
    },
    {
      "fileId": "15",
      "index": 14,
      "title": "Compare saved decisions",
      "group": "Compare",
      "instruction": "Contrast the saved cases. Identify one common principle, one meaningful difference and one risk of treating a case as precedent.",
      "scope": "Saved set",
      "fixedScope": true,
      "multiOnly": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome",
        "minTwoSaved"
      ]
    },
    {
      "fileId": "16",
      "index": 15,
      "title": "Examine all five decisions",
      "group": "Compare",
      "instruction": "Build a cross-case map of the five decisions. Which choices depend on ordering, identity or finality? Include a limiting example for each pattern.",
      "scope": "All five",
      "fixedScope": true,
      "multiOnly": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome"
      ]
    },
    {
      "fileId": "17",
      "index": 16,
      "title": "Design a reopening test",
      "group": "Reopen",
      "instruction": "For each record, define what new fact would justify a second review. Suggest one falsifiable check and an explicit threshold for reconsideration.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Review checklist",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": true,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome"
      ]
    },
    {
      "fileId": "18",
      "index": 17,
      "title": "Turn exceptions into tests",
      "group": "Evidence",
      "instruction": "Write portable acceptance cases covering the supplied exception and an alternative. Mark expected outcomes that require a policy choice.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Given / When / Then",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": true,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "exception"
      ]
    },
    {
      "fileId": "19",
      "index": 18,
      "title": "Separate facts from assumptions",
      "group": "Evidence",
      "instruction": "Separate the given observations from proposed policy and assumptions. Identify what evidence is missing.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": false,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence"
      ]
    },
    {
      "fileId": "20",
      "index": 19,
      "title": "Review my recommendations",
      "group": "Reopen",
      "instruction": "Compare my recommendations with the sample records. Look for discrepancies in my reasoning, including similar cases that I treated differently. If only one case is available, review it individually.",
      "scope": "My reviewed cases",
      "fixedScope": true,
      "multiOnly": false,
      "output": "Review memo",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": true,
        "objectionNotes": false
      },
      "requires": [
        "outcome",
        "recommendation",
        "minOneReviewed"
      ]
    },
    {
      "fileId": "21",
      "index": 20,
      "title": "Compare alternatives",
      "group": "Compare",
      "instruction": "Compare the cost and risks of each alternative with its proposal. Explain which differences prevent transferring it to a second case.",
      "scope": "Two decisions",
      "fixedScope": false,
      "multiOnly": true,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": []
    },
    {
      "fileId": "22",
      "index": 21,
      "title": "Prepare review questions",
      "group": "Share",
      "instruction": "Prepare questions for the contributor, reviewer and maintainer. Request one concrete piece of evidence per case.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Questions",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": true,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "roles"
      ]
    },
    {
      "fileId": "23",
      "index": 22,
      "title": "Brief my team",
      "group": "Share",
      "instruction": "Brief my team on the impact, disagreement and the next check for each case. Keep proposals separate from adopted rules.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "outcome"
      ]
    },
    {
      "fileId": "24",
      "index": 23,
      "title": "Write a decision memo",
      "group": "Share",
      "instruction": "Write a draft memo for discussion. Separate rationale, evidence, dissent, sample outcome and conditions for reopening in each case.",
      "scope": "Current case",
      "fixedScope": false,
      "multiOnly": false,
      "output": "Review memo",
      "include": {
        "evidence": true,
        "outcome": true,
        "roles": false,
        "exception": false,
        "recommendation": false,
        "objectionNotes": false
      },
      "requires": [
        "evidence",
        "outcome"
      ]
    }
  ],
  "groups": [
    "Understand",
    "Compare",
    "Evidence",
    "Challenge",
    "Reopen",
    "Share"
  ],
  "groupsTasks": [
    [
      0,
      1,
      6,
      7
    ],
    [
      4,
      14,
      15,
      20
    ],
    [
      2,
      13,
      17,
      18
    ],
    [
      3,
      5,
      8,
      12
    ],
    [
      9,
      10,
      16,
      19
    ],
    [
      11,
      21,
      22,
      23
    ]
  ],
  "scopes": [
    "Current case",
    "Two decisions",
    "Saved set",
    "All five",
    "My reviewed cases"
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
    "Timeline",
    "Review memo",
    "Questions",
    "FAQ"
  ],
  "audiences": [
    "General reader",
    "Software engineer",
    "Auditor",
    "Product owner",
    "QA engineer",
    "Technical lead"
  ],
  "depthNames": [
    "Brief",
    "Standard",
    "Detailed"
  ]
}
