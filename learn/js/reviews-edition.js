// SPDX-License-Identifier: MPL-2.0
// Editorial summaries and teaching cases. Official reports are registered separately.
export const points = {
  "er-0001-f06": {
    "title": "Which entry changed?",
    "topic": "Traceability",
    "art": "investigate",
    "summary": "A reconciliation team needs to connect a correction to the original accounting entry.",
    "reading": "Start with the adjustment. Can another operator find the exact transaction behind it, even when two amounts match?",
    "limit": "A matching amount alone cannot identify the original entry. The review does not prescribe a database design.",
    "test": "Create two €70 entries. Apply a €7 correction to the second and check which original the operator can retrieve.",
    "doc": "er-0001",
    "credit": "Vandeir Silva",
    "name": "What banking operations teach us about financial control",
    "source": "review-001-vandeir-silva.html#er-0001-f06",
    "dest": "lab",
    "code": "Original entry",
    "kind": "Featured"
  },
  "er-0001-f09": {
    "title": "Who approved it?",
    "topic": "Authorization",
    "art": "compare",
    "summary": "An investigator needs to identify who requested the adjustment and who authorized it.",
    "reading": "Look for two recorded actions. A final status can hide who made the request and whose decision allowed it.",
    "limit": "Knowing both names cannot establish that the approver had authority at that time. The applicable policy still matters.",
    "test": "Keep the original entry linked. Remove the approval record and check whether an investigator can still reconstruct the decision.",
    "doc": "er-0001",
    "credit": "Vandeir Silva",
    "name": "What banking operations teach us about financial control",
    "source": "review-001-vandeir-silva.html#er-0001-f09",
    "dest": "lab",
    "code": "Approval",
    "kind": "Featured"
  },
  "mandate": {
    "topic": "Mandate",
    "title": "Was the mandate active?",
    "art": "ledger",
    "summary": "The decision must be checked against the mandate valid at the time. Here the limit is €10 and the mandate expires at 10:00.",
    "reading": "Keep the decision time and the policy version together.",
    "limit": "The fictional policy says nothing about cut-offs at other institutions.",
    "test": "Compare €10 at 09:59 with €10 at 10:00.",
    "doc": "example-a",
    "credit": "Fictional review A",
    "name": "Approval mandates",
    "source": "",
    "dest": "authority",
    "code": "Mandate",
    "kind": "Fictional"
  },
  "separation": {
    "topic": "Separation",
    "title": "Can you approve your own request?",
    "art": "interview",
    "summary": "The sample procedure requires someone other than the requester to approve the adjustment.",
    "reading": "Two recorded names allow a reviewer to check whether the actors differ.",
    "limit": "Distinct names alone do not prove that the actors held the required permissions.",
    "test": "Keep time and amount fixed. Replace Supervisor B with the requester.",
    "doc": "example-a",
    "credit": "Fictional review A",
    "name": "Approval mandates",
    "source": "",
    "dest": "authority",
    "code": "Separation",
    "kind": "Fictional"
  },
  "dispatch": {
    "topic": "Dispatch",
    "title": "Was a transfer instruction sent?",
    "art": "transfer",
    "summary": "An outgoing message can show that the originating system attempted to send funds.",
    "reading": "Look for the payment reference in the receiving system.",
    "limit": "The message alone cannot prove that the recipient was credited.",
    "test": "Keep the outgoing message and remove the receiving confirmation.",
    "doc": "example-b",
    "credit": "Fictional review B",
    "name": "Payment reconciliation",
    "source": "",
    "dest": "casefile",
    "code": "Dispatch",
    "kind": "Fictional"
  },
  "destination": {
    "topic": "Destination",
    "title": "Which payment arrived?",
    "art": "register",
    "summary": "This example matches each receiving credit to the intended party, amount and reference.",
    "reading": "Compare both ends using a common reference before resolving the case.",
    "limit": "A matched credit alone cannot confirm how an authority applied a payment.",
    "test": "Keep the amount fixed but substitute another reference at the destination.",
    "doc": "example-b",
    "credit": "Fictional review B",
    "name": "Payment reconciliation",
    "source": "",
    "dest": "casefile",
    "code": "Destination",
    "kind": "Fictional"
  }
}

export const art = {
  "handoff": {
    "title": "A receipt changes hands",
    "caption": "A customer takes a stamped receipt. What evidence would show the payment reached its destination?",
    "width": 1536,
    "src": "img/expert-reviews/handoff-1536.webp"
  },
  "correction": {
    "title": "Tracing a correction",
    "caption": "An adjustment slip points back to the original line in the ledger.",
    "width": 1536,
    "src": "img/expert-reviews/correction-1536.webp"
  },
  "investigate": {
    "title": "Find the original",
    "caption": "The amount may match several entries. Look for an explicit link.",
    "width": 768,
    "src": "img/article-index/investigate.webp"
  },
  "compare": {
    "title": "Find the decision",
    "caption": "Check the request and the decision against the same adjustment.",
    "width": 660,
    "src": "img/search/compare.webp"
  },
  "postings": {
    "title": "Run the numbers",
    "caption": "A correct sum can coexist with missing records.",
    "width": 768,
    "src": "img/evidence/postings.webp"
  },
  "receipt": {
    "title": "The branch receipt",
    "caption": "The document tells you what happened at the counter.",
    "width": 768,
    "src": "img/agentic/receipt.webp"
  },
  "journal": {
    "title": "A local record",
    "caption": "Check what the originating system actually recorded.",
    "width": 768,
    "src": "img/specifications/record.webp"
  },
  "transfer": {
    "title": "A payment in transit",
    "caption": "Follow the reference across the handoff.",
    "width": 768,
    "src": "img/evidence/transfer.webp"
  },
  "balances": {
    "title": "At the destination",
    "caption": "Look for a credit that matches this instruction.",
    "width": 768,
    "src": "img/evidence/balances.webp"
  },
  "desk": {
    "title": "Independent reading",
    "caption": "Separate a reviewer’s observations from the questions the editor proposes.",
    "width": 768,
    "src": "img/architecture/research.webp"
  },
  "archive": {
    "title": "The review file",
    "caption": "Two findings in this edition share one source.",
    "width": 660,
    "src": "img/search/archive.webp"
  },
  "scales": {
    "title": "Weigh the conclusion",
    "caption": "A record can identify the approver. Check separately what that person was allowed to do.",
    "width": 768,
    "src": "img/evidence/scales.webp"
  },
  "clock": {
    "title": "The minute that matters",
    "caption": "A signature needs a time. Which mandate was active when the decision was made?",
    "width": 1536,
    "src": "img/expert-reviews/clock-1536.webp"
  },
  "ledger": {
    "title": "What the register says",
    "caption": "Read the mandate in force when the approval happened.",
    "width": 768,
    "src": "img/article-index/ledger.webp"
  },
  "register": {
    "title": "The matching reference",
    "caption": "Match the payee and reference before closing a payment exception.",
    "width": 768,
    "src": "img/article-index/register.webp"
  },
  "type": {
    "title": "Add your own excerpt",
    "caption": "Use a public passage or an anonymized account you have permission to share.",
    "width": 768,
    "src": "img/about/typewriter.webp"
  },
  "interview": {
    "title": "A conversation about practice",
    "caption": "An expert brings professional context to a concrete question.",
    "width": 768,
    "src": "img/about/interview.webp"
  }
}

export const lenses = {
  "summary": "Summary",
  "reading": "Our reading",
  "limit": "Limit",
  "test": "Test idea"
}

export const presets = {
  "One adjustment": [
    "er-0001-f06",
    "er-0001-f09"
  ],
  "Authority": [
    "er-0001-f09",
    "mandate"
  ],
  "Two roles": [
    "er-0001-f09",
    "separation"
  ],
  "Matching records": [
    "er-0001-f06",
    "destination"
  ],
  "Payment trail": [
    "dispatch",
    "destination"
  ]
}

export const questions = {
  "er-0001-f06|er-0001-f09": "Can you prove who approved a change if you cannot tie it to the original entry?",
  "er-0001-f06|mandate": "Which original amount should the reviewer use when checking a mandate?",
  "er-0001-f06|separation": "Can a link to the original reveal whether the same person requested and approved the change?",
  "dispatch|er-0001-f06": "Which record links a correction to the instruction that left the bank?",
  "destination|er-0001-f06": "If two amounts match, which reference connects the right records?",
  "er-0001-f09|mandate": "Does the name of the approver establish their authority at the time?",
  "er-0001-f09|separation": "Two roles appear on the record. Did two different people act?",
  "dispatch|er-0001-f09": "Can an authorized instruction still fail to reach the destination?",
  "destination|er-0001-f09": "What would connect the approval to the credit at the destination?",
  "mandate|separation": "Could a timely approval still violate the separation rule?",
  "dispatch|mandate": "Which event should the mandate cover, approval or dispatch?",
  "destination|mandate": "Could a confirmed credit hide an approval outside its mandate?",
  "dispatch|separation": "Can the outgoing message tell us who performed each role?",
  "destination|separation": "Would matching the credit prove the request had a separate approver?",
  "destination|dispatch": "Which evidence connects a sent instruction to a received payment?"
}

export const exercises = [
  {
    "label": "Authority",
    "claim": "The approval record names the approver. That proves they had authority for this amount.",
    "answer": "Beyond scope",
    "reason": "An identity tells us who acted. Permission depends on the mandate in force at the time.",
    "id": "er-0001-f09"
  },
  {
    "label": "Matching amounts",
    "claim": "Two equal amounts always identify the same original entry.",
    "answer": "Contradicted",
    "reason": "Two distinct entries can each be €70. The correction needs a link to the right one.",
    "id": "er-0001-f06"
  },
  {
    "label": "Roles",
    "claim": "The review distinguishes the person who requested the change from the one who approved it.",
    "answer": "Supported",
    "reason": "The selected finding calls for identifying the requester and the authorizer.",
    "id": "er-0001-f09"
  },
  {
    "label": "Cut-off",
    "claim": "This example permits an approval at exactly 10:00.",
    "answer": "Contradicted",
    "reason": "The fictional mandate expires at 10:00. An approval at that instant is too late.",
    "id": "mandate"
  },
  {
    "label": "Tax payment",
    "claim": "A matching credit proves that the underlying tax obligation was discharged.",
    "answer": "Beyond scope",
    "reason": "The exercise confirms a payment record. The tax authority’s allocation of that payment is a separate question.",
    "id": "destination"
  }
]

export const verdicts = [
  "Supported",
  "Beyond scope",
  "Contradicted"
]

export const records = [
  [
    "Original entry linked",
    "Entry 184"
  ],
  [
    "Requester recorded",
    "Operator A"
  ],
  [
    "Approver recorded",
    "Supervisor B"
  ]
]

export const stages = {
  "Receipt": {
    "art": "receipt",
    "title": "The customer has a stamped receipt.",
    "why": "It records the branch interaction. Whether the funds reached the recipient remains open."
  },
  "Debit": {
    "art": "journal",
    "title": "The account shows a debit.",
    "why": "The payer’s account changed. Look for a matching transfer record before concluding where the money went."
  },
  "Remittance": {
    "art": "transfer",
    "title": "An outgoing instruction exists.",
    "why": "It shows an attempt to send funds. Check the recipient, amount and final outcome against the same reference."
  },
  "Destination": {
    "art": "balances"
  }
}

export const outcomes = {
  "Pending": {
    "title": "Awaiting confirmation",
    "why": "A debit and a remittance record do not confirm a credit. Ask the destination for a record tied to this instruction."
  },
  "Mismatch": {
    "title": "The amount matches. The reference differs.",
    "why": "A payment of the same size arrived, but it points to another reference. Keep this instruction unresolved."
  },
  "Matched": {
    "title": "A matching credit is confirmed.",
    "why": "In this example, the destination confirms the amount and reference. A separate check may still be needed to establish that the tax obligation was settled."
  }
}

export const editor = {
  "modes": [
    "Explain the review",
    "Compare findings",
    "Challenge our reading",
    "Design an acceptance test",
    "Trace the evidence",
    "Find missing records",
    "Interview the reviewer",
    "Review my workflow",
    "Map the evidence",
    "Check independence",
    "Reconcile disagreement",
    "Draft a policy",
    "Compare reviews"
  ],
  "instructions": [
    "Explain the selected observation in plain language. Define the control and give a new example.",
    "Compare the selected findings. Identify what each establishes, what they share and what remains unresolved. Separate examples from professional evidence.",
    "Test the editorial interpretation against the stated scope. Give a counterexample and propose the smallest additional check that would resolve it.",
    "Propose a Given / When / Then acceptance test for each control. Include a negative case and identify visible evidence of the outcome.",
    "Reconstruct the record trail step by step. Distinguish an observed event from an inference. State what the next record could establish.",
    "List the missing records and explain which conclusion depends on each. Prioritize a single follow-up check.",
    "Draft three follow-up questions for a banking operations specialist. Explain what uncertainty each question addresses. Do not speak on the reviewer’s behalf.",
    "Ask me about my workflow first. Separate what the system actually records from what policy requires. Ask for anonymized examples only.",
    "Build a matrix of claims, source status, assumptions, limits and possible verification steps.",
    "Identify shared reports, authors and dependencies. Separate an illustrative argument from independent evidence. Flag unknown provenance.",
    "Identify the source of any disagreement. Check timing, policy, terminology and units before claiming a contradiction. State when there is no conflict.",
    "Draft two alternative policies. Compare their tradeoffs on a boundary example and propose one acceptance test for each. Label them as proposals.",
    "Group the selected passages by report. Compare each report’s scope, author status, assumptions and proposed controls. Identify complementary evidence, gaps and one question for each report. Never attribute a simulated passage to a specialist."
  ],
  "formats": [
    "Short explanation",
    "Evidence table",
    "Given / When / Then",
    "Review checklist",
    "Interview guide",
    "Decision memo",
    "Mermaid flowchart"
  ],
  "languages": [
    "English",
    "Português (Brasil)",
    "Deutsch",
    "Español",
    "Français"
  ],
  "depths": [
    "Brief",
    "Standard",
    "Detailed"
  ],
  "audiences": [
    "General reader",
    "Software engineer",
    "Auditor",
    "Product owner",
    "Researcher"
  ],
  "contextKeys": [
    "",
    "lab",
    "authority",
    "trail",
    "case",
    "both",
    "claim"
  ],
  "contextNames": [
    "No example",
    "€7 adjustment",
    "Approval mandate",
    "Payment trail",
    "Published interview",
    "Cross-reading",
    "Claim under review"
  ],
  "flags": [
    "Links",
    "Editorial reading",
    "Limits",
    "Test ideas"
  ],
  "challenges": [
    "Check the claim",
    "Change a premise",
    "Find a counterexample",
    "Review the method",
    "Check independence",
    "Find missing evidence"
  ],
  "defaults": [
    "Short explanation",
    "Evidence table",
    "Short explanation",
    "Given / When / Then",
    "Evidence table",
    "Review checklist",
    "Interview guide",
    "Review checklist",
    "Evidence table",
    "Evidence table",
    "Evidence table",
    "Decision memo",
    "Evidence table"
  ]
}
