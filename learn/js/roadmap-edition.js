// SPDX-License-Identifier: MPL-2.0
// Fictional teaching studies and prompt templates. Project priorities are read separately at build time.
export const studies = [
  {
    "id": "retry",
    "title": "Payment retries",
    "lead": "Follow a payment from a second tap to the evidence an auditor would need.",
    "lab": [
      "One payment.",
      "Two requests.",
      "The screen froze after checkout. Does the next tap refer to the same payment?",
      "receipts"
    ],
    "example": true,
    "notes": [
      {
        "short": "A written rule",
        "area": "CoreDoc",
        "art": "journal",
        "title": "What counts as one payment?",
        "body": "A customer pays €7 and the screen freezes. Write down what makes a second attempt the same instruction.",
        "need": "A rule that names the key, sender, recipient, amount and currency used in this example.",
        "check": "Show one exact retry and one changed instruction. A reader can explain why the outcomes differ.",
        "gap": "Can the same key be used by two different senders?",
        "contribute": "Suggest a pair of instructions that look alike but should lead to different decisions.",
        "id": "retry-foundation",
        "phase": "Foundation"
      },
      {
        "short": "Field evidence",
        "area": "Research & Evidence",
        "art": "interview",
        "title": "What happened after the timeout?",
        "body": "Compare the customer’s account with a payment record. A missing confirmation alone tells us little about the transfer.",
        "need": "An anonymised sequence of events, with the original request and the first visible posting.",
        "check": "A reviewer can distinguish a lost confirmation from a payment that was never accepted.",
        "gap": "What could the support team see while the first attempt was pending?",
        "contribute": "Describe the event sequence without names, account numbers or production logs.",
        "id": "retry-in-review",
        "phase": "In review"
      },
      {
        "short": "A portable test",
        "area": "Conformance",
        "art": "postings",
        "title": "Can a retry charge you twice?",
        "body": "Turn the €7 timeout into a test that two independent teams could run. Check the ledger as well as the response.",
        "need": "An agreed identity rule and a timeline that shows when the first payment committed.",
        "check": "An exact retry returns the prior outcome with one posting. A changed amount is flagged without posting it.",
        "gap": "What should the caller see if the first request is still in progress?",
        "contribute": "Propose an input that distinguishes a completed retry from a concurrent request.",
        "id": "retry-up-next",
        "phase": "Up next"
      },
      {
        "short": "An audit trail",
        "area": "Audit",
        "art": "investigate",
        "title": "Could an auditor retrace it?",
        "body": "Explore a record that explains why a second request produced no new transfer, even when it arrived much later.",
        "need": "A stable way to link an attempt, its decision and the original posting without exposing private data.",
        "check": "An independent reader can trace both attempts to the same payment and identify the reason for each response.",
        "gap": "Which fields could be omitted without losing that explanation?",
        "contribute": "Sketch a minimal audit record and describe one conclusion it cannot support.",
        "id": "retry-exploring",
        "phase": "Exploring"
      }
    ],
    "test": "retry-up-next",
    "cover": [
      "The €7 that",
      "came back.",
      "A customer taps twice. One payment goes through. What should the second tap return?",
      "At the checkout, a customer sends €7. The screen spins until the confirmation disappears. The shop has already been paid. From the customer’s side, trying again seems reasonable.",
      "A receipt answers one question. The ledger answers another. A second receipt may describe the same posting, or a second transfer. To tell which one, a reviewer needs a link between the attempts and the posting.",
      "Run the story again, moving the second tap a little earlier. This time the first payment has no final result to return.",
      "press"
    ],
    "choices": {
      "replay": "Replay",
      "conflict": "Conflict",
      "pending": "Pending"
    },
    "cases": [
      {
        "label": "Same €7",
        "question": "The first €7 payment is complete. The same key and payment details arrive again.",
        "expected": "replay",
        "headline": "Replay the result",
        "reason": "Return the first receipt. The ledger still shows one €7 payment.",
        "follow": "What would prove that the two receipts refer to the same posting?"
      },
      {
        "label": "Now €8",
        "question": "The first €7 payment is complete. The retry uses the same key but asks for €8.",
        "expected": "conflict",
        "headline": "Flag a conflict",
        "reason": "Keep the original €7 posting. The changed amount needs a separate decision.",
        "follow": "Which parts of the payment identify a different instruction?"
      },
      {
        "label": "Still pending",
        "question": "A second €7 request arrives with the same key while the first is still being processed.",
        "expected": "pending",
        "headline": "Leave it pending",
        "reason": "Do not submit another payment. This example reports the first attempt as pending. Its final outcome is still unknown.",
        "follow": "How should a client learn the final result without starting another payment?"
      }
    ]
  },
  {
    "id": "allocation",
    "title": "Money allocation",
    "lead": "Track an extra cent from an allocation rule to three receipts.",
    "lab": [
      "Three people.",
      "One spare cent.",
      "A receipt can add up and still pay the wrong person. Check the named amounts.",
      "trays"
    ],
    "example": true,
    "notes": [
      {
        "short": "The priority rule",
        "art": "journal",
        "title": "Who gets the extra cent?",
        "body": "Three people share €10. Each can take €3.33. The last cent needs a rule that everyone can read.",
        "need": "A named order for recipients and a policy for indivisible cents.",
        "check": "The rule names who receives each leftover cent and explains the tie-break.",
        "gap": "Does the order of a request define priority?",
        "contribute": "Describe a tie-break with a tiny worked example.",
        "area": "CoreDoc",
        "id": "allocation-foundation",
        "phase": "Foundation"
      },
      {
        "short": "Worked examples",
        "art": "envelopes",
        "title": "What can a receipt prove?",
        "body": "Read three receipts next to each other. The total alone cannot identify the recipient of the last cent.",
        "need": "A total, three named shares and the order used at the time.",
        "check": "A reviewer can reconstruct which person received the extra cent.",
        "gap": "Is the ordering visible to all three recipients?",
        "contribute": "Submit two allocations with equal totals but different named shares.",
        "area": "Research & Evidence",
        "id": "allocation-in-review",
        "phase": "In review"
      },
      {
        "short": "An allocation test",
        "art": "balances",
        "title": "Can the total hide a mistake?",
        "body": "Compare the same €10 split in two systems. A total of €10 can be correct even if the wrong account gets the extra cent.",
        "need": "Cases with zero, one and two cents left after equal division.",
        "check": "Both systems agree on every named share for each input, including a reversed priority.",
        "gap": "Would the test still catch a reordered list?",
        "contribute": "Propose an input that passes a sum-only check but pays the wrong recipient.",
        "area": "Conformance",
        "id": "allocation-up-next",
        "phase": "Up next"
      },
      {
        "short": "Reconciliation",
        "art": "scales",
        "title": "Can we reconstruct every share?",
        "body": "Rebuild a split from the recorded order, the policy revision and the original amount.",
        "need": "A link from each share to the split and its original inputs.",
        "check": "A reviewer can reproduce the split and trace each cent to a named share.",
        "gap": "What happens if the priority policy changes tomorrow?",
        "contribute": "Sketch the smallest useful reconciliation record.",
        "area": "Audit",
        "id": "allocation-exploring",
        "phase": "Exploring"
      }
    ],
    "test": "allocation-up-next",
    "cover": [
      "One cent,",
      "three claims.",
      "Three people share €10. Two systems balance to the cent. Only one follows the agreed order.",
      "A sees €3.33 on a receipt, B sees €3.33 and C sees €3.34. The bookkeeper adds the entries and finds exactly €10.",
      "The agreement gave A first priority. A second system honours that order and pays A €3.34 instead. Anyone comparing the totals alone will call both systems correct.",
      "Replace €10 with €9.99 and both systems agree. A good test needs both the exact split and the uneven one.",
      "trays"
    ],
    "choices": {
      "first": "A only",
      "both": "A and B",
      "none": "Nobody"
    },
    "cases": [
      {
        "label": "€10.00",
        "question": "Divide €10 equally among A, B and C. Give spare cents to A first, then B, then C. Who gets €3.34?",
        "expected": "first",
        "headline": "A gets the extra cent",
        "reason": "€3.34 + €3.33 + €3.33 = €10.00. The order assigns the one spare cent to A.",
        "follow": "What if C were first in the order?",
        "cents": 1000
      },
      {
        "label": "€10.01",
        "question": "Divide €10.01 equally. Give spare cents in A, B, C order. Who gets €3.34?",
        "expected": "both",
        "headline": "A and B each get one",
        "reason": "€3.34 + €3.34 + €3.33 = €10.01. Two cents remain after the base split.",
        "follow": "Could one person receive both cents under this rule?",
        "cents": 1001
      },
      {
        "label": "€9.99",
        "question": "Divide €9.99 equally among three people in A, B, C order. Who gets €3.34?",
        "expected": "none",
        "headline": "Nobody gets an extra cent",
        "reason": "All three receive €3.33. This case cannot distinguish two different priority rules.",
        "follow": "Which nearby amount would reveal a priority error?",
        "cents": 999
      }
    ]
  },
  {
    "id": "approval",
    "title": "Approvals",
    "lead": "Trace the decision from an invoice edit to the approval record.",
    "lab": [
      "One signature.",
      "Two revisions.",
      "The invoice changed after the review. Which decision can the system use?",
      "approval"
    ],
    "example": true,
    "notes": [
      {
        "short": "The decision",
        "art": "journal",
        "title": "What did the manager approve?",
        "body": "An invoice is approved for €70. A new copy says €90. Decide what the original signature covered.",
        "need": "A revision identifier and a list of fields that matter to the decision.",
        "check": "An example distinguishes the approved revision from a later edit.",
        "gap": "Does a change in currency always require review?",
        "contribute": "Name one change that should invalidate an approval and explain why.",
        "area": "CoreDoc",
        "id": "approval-foundation",
        "phase": "Foundation"
      },
      {
        "short": "Revision history",
        "art": "interview",
        "title": "Which amount was on screen?",
        "body": "Compare a reviewer’s account with a timestamped history of invoice revisions.",
        "need": "An anonymised decision record linked to the exact displayed revision.",
        "check": "A reviewer can identify which amount was visible when the decision was made.",
        "gap": "Can a delayed screen show a stale revision?",
        "contribute": "Describe a late edit without sharing production data.",
        "area": "Research & Evidence",
        "id": "approval-in-review",
        "phase": "In review"
      },
      {
        "short": "A revision test",
        "art": "investigate",
        "title": "Does the signature still count?",
        "body": "Change €70 to €90 after approval. Try to release the updated invoice using the earlier decision.",
        "need": "Two distinct invoice revisions and a proposed rule binding approval to the reviewed revision.",
        "check": "Only the original revision can use its approval. A changed revision must be reviewed again.",
        "gap": "What if an edit arrives while the manager clicks approve?",
        "contribute": "Describe a test for a late decision on a previous invoice revision.",
        "area": "Conformance",
        "id": "approval-up-next",
        "phase": "Up next"
      },
      {
        "short": "Decision history",
        "art": "lens",
        "title": "Who authorised this revision?",
        "body": "Follow the released invoice back to its decision and compare the amount and revision side by side.",
        "need": "A link between release, decision, actor and invoice revision.",
        "check": "A reviewer can identify the authority for the released amount and distinguish superseded decisions.",
        "gap": "How much decision history should a reviewer see?",
        "contribute": "List the facts an auditor would need to reconstruct this release.",
        "area": "Audit",
        "id": "approval-exploring",
        "phase": "Exploring"
      }
    ],
    "test": "approval-up-next",
    "cover": [
      "A signature",
      "for €70.",
      "The invoice now says €90. The person who approved it remembers a different number.",
      "A manager opens an invoice for €70 and signs it. A colleague then adds a €20 expense. The system keeps the green approval mark where it was.",
      "That mark conceals an important question. Does the decision belong to an invoice number or to a particular revision? In this example the approval belongs to the reviewed revision.",
      "Now put the edit between the moment the manager opens the document and the moment the signature arrives. Which revision does that signature describe?",
      "approval"
    ],
    "choices": {
      "use": "Use approval",
      "review": "Review again",
      "late": "Reject stale decision"
    },
    "cases": [
      {
        "label": "Same revision",
        "question": "A manager approved revision 1 for €70. It is still current, all other checks have passed and approval covers this exact revision.",
        "expected": "use",
        "headline": "Use the approval",
        "reason": "The current invoice matches the revision that was approved.",
        "follow": "Which identifier proves that match?"
      },
      {
        "label": "Now €90",
        "question": "Revision 1 for €70 was approved. Revision 2 changes the total to €90. This policy binds approval to a revision.",
        "expected": "review",
        "headline": "Request a new review",
        "reason": "Revision 2 has no decision of its own. Preserve the earlier approval with revision 1.",
        "follow": "Would a one-cent change make a difference?"
      },
      {
        "label": "Late decision",
        "question": "While a manager reviews revision 1, revision 2 is created. The approval for revision 1 arrives late. What happens to that incoming decision under a current-revision-only policy?",
        "expected": "late",
        "headline": "Reject the stale decision",
        "reason": "The approval refers to an outdated revision. Record the attempt and leave revision 2 awaiting review.",
        "follow": "What evidence would distinguish a late approval from a valid one?"
      }
    ]
  }
]

export const roleChecks = [
  [
    "Describe the exact input and initial state.",
    "Identify the observable result and one exception.",
    "Name a counterexample that can expose an incorrect implementation."
  ],
  [
    "Identify the decision and its supporting record.",
    "Trace the example to the original input.",
    "State what a reviewer still cannot conclude."
  ],
  [
    "Explain who is affected and what they would see.",
    "State which outcome needs a policy decision.",
    "Write one question to resolve before release."
  ]
]

export const bridgePoints = [
  {
    "label": "Foundation",
    "x": "14%",
    "y": "71%"
  },
  {
    "label": "In review",
    "x": "35%",
    "y": "54%"
  },
  {
    "label": "Up next",
    "x": "55%",
    "y": "41%"
  },
  {
    "label": "Exploring",
    "x": "73%",
    "y": "31%"
  }
]

export const gallery = [
  {
    "key": "bridge",
    "title": "The unfinished span",
    "caption": "The solid line marks the starting point. The dotted section represents work that still needs a decision.",
    "section": "case",
    "width": 1774,
    "height": 887,
    "small": true,
    "image": "roadmap/bridge"
  },
  {
    "key": "press",
    "title": "From a rule to a test",
    "caption": "A plain-language rule becomes a case another team can run.",
    "section": "invite",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "release/press"
  },
  {
    "key": "journal",
    "title": "Write the rule",
    "caption": "Record what makes two instructions the same.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "specifications/record"
  },
  {
    "key": "interview",
    "title": "Review a real case",
    "caption": "Ask a practitioner what the customer saw after a timeout.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "about/interview"
  },
  {
    "key": "postings",
    "title": "Count the postings",
    "caption": "Two responses can refer to a single movement of money.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "evidence/postings"
  },
  {
    "key": "investigate",
    "title": "Trace a decision",
    "caption": "Link the retry to the original instruction.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "article-index/investigate"
  },
  {
    "key": "receipts",
    "title": "The second request",
    "caption": "After a timeout the first payment may already have reached the ledger.",
    "section": "lab",
    "width": 1729,
    "height": 910,
    "small": true,
    "image": "roadmap/receipts"
  },
  {
    "key": "research",
    "title": "Compare the evidence",
    "caption": "Check what each milestone needs before drawing conclusions.",
    "section": "matrix",
    "width": 768,
    "height": 512,
    "small": false,
    "image": "home/research"
  },
  {
    "key": "desk",
    "title": "A question for your AI",
    "caption": "Read and edit the question before sharing it with an assistant.",
    "section": "ask",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "architecture/research"
  },
  {
    "key": "approval",
    "title": "Which version was signed?",
    "caption": "An approval identifies a decision about a specific revision.",
    "section": "lab",
    "width": 1774,
    "height": 887,
    "small": true,
    "image": "roadmap/approval"
  },
  {
    "key": "balances",
    "title": "Two ways to split a sum",
    "caption": "A conserved total can still conceal a different allocation.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "evidence/balances"
  },
  {
    "key": "books",
    "title": "The project library",
    "caption": "Follow all three proposals through their milestones.",
    "section": "directions",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "release/books"
  },
  {
    "key": "edit",
    "title": "Review a milestone",
    "caption": "Keep evidence, interpretation and open decisions separate.",
    "section": "review",
    "width": 1752,
    "height": 897,
    "small": true,
    "image": "contributing/edit"
  },
  {
    "key": "envelopes",
    "title": "Three recipients",
    "caption": "A single extra cent makes the order of recipients visible.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "article-index/envelopes"
  },
  {
    "key": "lens",
    "title": "Read the source",
    "caption": "Look for evidence behind each decision.",
    "section": "chain",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "release/lens"
  },
  {
    "key": "scales",
    "title": "What needs to balance?",
    "caption": "Check the complete payment as well as each share.",
    "section": "chain",
    "width": 768,
    "height": 512,
    "small": true,
    "image": "evidence/scales"
  },
  {
    "key": "trays",
    "title": "The extra cent",
    "caption": "An indivisible remainder forces a choice.",
    "section": "lab",
    "width": 1536,
    "height": 1024,
    "small": true,
    "image": "implementation/trays"
  }
]

export const ai = {
  "scopes": [
    "One milestone",
    "Endpoints",
    "Full path",
    "All four stages",
    "Across topics",
    "Saved milestones"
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
    "Team briefing",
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
  ],
  "groups": [
    [
      "Understand",
      [
        0,
        12,
        15,
        11
      ]
    ],
    [
      "Compare",
      [
        4,
        6,
        13,
        14
      ]
    ],
    [
      "Evidence",
      [
        1,
        2,
        7,
        18
      ]
    ],
    [
      "Test",
      [
        3,
        9,
        16,
        17
      ]
    ],
    [
      "Contribute",
      [
        8,
        19,
        20,
        22
      ]
    ],
    [
      "Share",
      [
        5,
        10,
        21,
        23
      ]
    ]
  ],
  "tasks": [
    {
      "fileId": "01",
      "index": 0,
      "title": "Explain this milestone",
      "group": "Understand",
      "instruction": "Explain the purpose of this milestone in everyday language with one concrete example.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "02",
      "index": 1,
      "title": "Check readiness",
      "group": "Evidence",
      "instruction": "Separate the proposed acceptance criterion from the evidence that would demonstrate it.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Review checklist",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "03",
      "index": 2,
      "title": "Find missing evidence",
      "group": "Evidence",
      "instruction": "Identify the most useful missing evidence and how to obtain it.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "04",
      "index": 3,
      "title": "Challenge the proposal",
      "group": "Test",
      "instruction": "Give a competing proposal and one check that would change the decision.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "05",
      "index": 4,
      "title": "Compare two milestones",
      "group": "Compare",
      "instruction": "Compare only the selected milestones. Show the difference in purpose, evidence and readiness.",
      "scope": "Endpoints",
      "fixedScope": true,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "06",
      "index": 5,
      "title": "Trace the full roadmap",
      "group": "Share",
      "instruction": "Trace every milestone in the selected topic. Distinguish starting assumptions from unresolved work.",
      "scope": "All four stages",
      "fixedScope": true,
      "output": "Timeline",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "07",
      "index": 6,
      "title": "Trace dependencies",
      "group": "Compare",
      "instruction": "For every milestone in the selected span, explain what it might depend on. Mark inferred dependencies.",
      "scope": "Full path",
      "fixedScope": true,
      "output": "Timeline",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "08",
      "index": 7,
      "title": "Find a missing step",
      "group": "Evidence",
      "instruction": "Find an omitted decision between these stages and suggest a small way to check it.",
      "scope": "Full path",
      "fixedScope": true,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "09",
      "index": 8,
      "title": "Suggest a contribution",
      "group": "Contribute",
      "instruction": "Offer a practical contribution for my role, a deliverable and one question for a maintainer.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Review checklist",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "10",
      "index": 9,
      "title": "Test the selected policy",
      "group": "Test",
      "instruction": "Evaluate the selected financial example. Give a counterexample and propose a language-neutral acceptance test.",
      "scope": "One milestone",
      "fixedScope": true,
      "output": "Given / When / Then",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": true,
        "checklist": false
      },
      "requires": [
        "financialCase"
      ]
    },
    {
      "fileId": "11",
      "index": 10,
      "title": "Write a review brief",
      "group": "Share",
      "instruction": "Draft a short review brief for my role. Name the decision, risks, unknowns and evidence needed.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Team briefing",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "12",
      "index": 11,
      "title": "Ask my own question",
      "group": "Understand",
      "instruction": "Answer the reader question using the selected material. Explain what remains unknown.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": [
        "question"
      ]
    },
    {
      "fileId": "13",
      "index": 12,
      "title": "Explore the cover story",
      "group": "Understand",
      "instruction": "Use the supplied story to explain why the selected milestone matters. Identify one limit of the story.",
      "scope": "One milestone",
      "fixedScope": true,
      "output": "Short explanation",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": true,
        "financialCase": false,
        "checklist": false
      },
      "requires": [
        "story"
      ]
    },
    {
      "fileId": "14",
      "index": 13,
      "title": "Compare the three proposed tests",
      "group": "Compare",
      "instruction": "Compare the three proposed tests across topics. What does each one catch that a shallow check could miss?",
      "scope": "Across topics",
      "fixedScope": true,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "15",
      "index": 14,
      "title": "Compare saved milestones",
      "group": "Compare",
      "instruction": "Use only the saved milestones. Label gaps, preserve the original topics and avoid assuming a shared chronology.",
      "scope": "Saved milestones",
      "fixedScope": true,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": [
        "twoSaved"
      ]
    },
    {
      "fileId": "16",
      "index": 15,
      "title": "Separate facts from assumptions",
      "group": "Understand",
      "instruction": "Distinguish example inputs, assumptions, proposed rules and unverified outcomes.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "17",
      "index": 16,
      "title": "Find a counterexample",
      "group": "Test",
      "instruction": "Design the smallest counterexample to the selected policy. Explain what a weak test would miss.",
      "scope": "One milestone",
      "fixedScope": true,
      "output": "Given / When / Then",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": true,
        "checklist": false
      },
      "requires": [
        "financialCase"
      ]
    },
    {
      "fileId": "18",
      "index": 17,
      "title": "Draft acceptance cases",
      "group": "Test",
      "instruction": "Write one happy path and two boundary cases. Use concrete expected fields and make assumptions explicit.",
      "scope": "One milestone",
      "fixedScope": true,
      "output": "Given / When / Then",
      "include": {
        "evidence": true,
        "questions": true,
        "role": false,
        "story": false,
        "financialCase": true,
        "checklist": false
      },
      "requires": [
        "financialCase"
      ]
    },
    {
      "fileId": "19",
      "index": 18,
      "title": "Review the audit trail",
      "group": "Evidence",
      "instruction": "List the minimum records a reviewer needs. Explain what each record proves and what it leaves uncertain.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Evidence table",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "20",
      "index": 19,
      "title": "Review my checklist",
      "group": "Contribute",
      "instruction": "Review the reader’s own checklist. Separate unchecked items from items the reader marked, which remain unverified.",
      "scope": "One milestone",
      "fixedScope": true,
      "output": "Review checklist",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": true
      },
      "requires": [
        "checklist"
      ]
    },
    {
      "fileId": "21",
      "index": 20,
      "title": "Prepare an interview",
      "group": "Contribute",
      "instruction": "Write five questions to ask a practitioner about this example. Request no personal or production data.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Questions",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "22",
      "index": 21,
      "title": "Brief the team",
      "group": "Share",
      "instruction": "Brief a team on this proposed work. Include one decision, one unresolved point and a next step.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Team briefing",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "23",
      "index": 22,
      "title": "Draft a project question",
      "group": "Contribute",
      "instruction": "Draft a precise question for a maintainer. Explain what the answer would change. Do not send it.",
      "scope": "One milestone",
      "fixedScope": false,
      "output": "Questions",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "fileId": "24",
      "index": 23,
      "title": "Prepare a handoff",
      "group": "Share",
      "instruction": "Prepare a handoff for another reviewer. Include self-reported checks, unresolved questions and proposed evidence.",
      "scope": "One milestone",
      "fixedScope": true,
      "output": "Team briefing",
      "include": {
        "evidence": true,
        "questions": true,
        "role": true,
        "story": false,
        "financialCase": false,
        "checklist": true
      },
      "requires": [
        "checklist"
      ]
    }
  ]
}
