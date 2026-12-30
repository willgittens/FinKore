// SPDX-License-Identifier: MPL-2.0
// Editorial illustrations and local prompt templates for Release Notes.
export const gallery = [
  {
    "key": "books",
    "title": "A bookmark in the archive",
    "caption": "The bookmark takes you back to the edition you were reading.",
    "section": "archive",
    "points": [
      {
        "name": "Archive",
        "text": "Reopen a single edition without changing the range.",
        "xPercent": 24,
        "yPercent": 64
      },
      {
        "name": "Bookmark",
        "text": "Choose the editions you want in your reading list.",
        "xPercent": 54,
        "yPercent": 74
      },
      {
        "name": "Next page",
        "text": "Compare the selected notes or turn them into a question.",
        "xPercent": 58,
        "yPercent": 32
      }
    ],
    "image": "release/books",
    "width": 1536,
    "height": 1024,
    "small": true
  },
  {
    "key": "balances",
    "title": "Three accounts, one cent",
    "caption": "Changing the recipient can leave the total intact.",
    "section": "lab",
    "points": [],
    "image": "evidence/balances",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "envelopes",
    "title": "First in line",
    "caption": "The order of the recipients matters when the split is uneven.",
    "section": "lab",
    "points": [],
    "image": "article-index/envelopes",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "type",
    "title": "A note for the team",
    "caption": "Review the evidence before your next handoff.",
    "section": "matrix",
    "points": [],
    "image": "about/typewriter",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "press",
    "title": "Fresh off the press",
    "caption": "A new edition brings an old question back to the reader.",
    "section": "invite",
    "points": [
      {
        "name": "The question",
        "text": "Begin with the decision that matters to the reader.",
        "xPercent": 42,
        "yPercent": 20
      },
      {
        "name": "The edition",
        "text": "Read the selected story and its supporting observations.",
        "xPercent": 49,
        "yPercent": 56
      },
      {
        "name": "Previous issues",
        "text": "Return to an older note to test how the explanation evolved.",
        "xPercent": 38,
        "yPercent": 85
      }
    ],
    "image": "release/press",
    "width": 1536,
    "height": 1024,
    "small": true
  },
  {
    "key": "lens",
    "title": "Two editions under a lens",
    "caption": "Compare the changes and inspect the evidence behind them.",
    "section": "case",
    "points": [
      {
        "name": "Baseline",
        "text": "Read the earlier note first. It sets the starting point for this comparison.",
        "xPercent": 23,
        "yPercent": 34
      },
      {
        "name": "Difference",
        "text": "Separate a new statement from a claim that the financial contract has changed.",
        "xPercent": 45,
        "yPercent": 49
      },
      {
        "name": "Follow-up",
        "text": "Open the later note to find the evidence you still need.",
        "xPercent": 72,
        "yPercent": 26
      }
    ],
    "image": "release/lens",
    "width": 1536,
    "height": 1024,
    "small": true
  },
  {
    "key": "research",
    "title": "A source beside a rule",
    "caption": "A publication can inform a rule. The contract still needs its own text.",
    "section": "chain",
    "points": [],
    "image": "home/research",
    "width": 768,
    "height": 512,
    "small": false
  },
  {
    "key": "interview",
    "title": "A conversation about practice",
    "caption": "An interview makes a decision easier to understand.",
    "section": "chain",
    "points": [],
    "image": "about/interview",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "postings",
    "title": "One entry at a time",
    "caption": "A worked case makes each amount visible.",
    "section": "chain",
    "points": [],
    "image": "evidence/postings",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "investigate",
    "title": "Check the trail",
    "caption": "Separate the observation from the interpretation.",
    "section": "chain",
    "points": [],
    "image": "article-index/investigate",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "trays",
    "title": "The unassigned cent",
    "caption": "A total can balance even when a cent reaches the wrong account.",
    "section": "draft",
    "points": [],
    "image": "implementation/trays",
    "width": 1536,
    "height": 1024,
    "small": true
  },
  {
    "key": "edit",
    "title": "Review the brief",
    "caption": "Write down the source, the change and the question that remains.",
    "section": "draft",
    "points": [],
    "image": "contributing/edit",
    "width": 1752,
    "height": 897,
    "small": true
  },
  {
    "key": "scales",
    "title": "What tips the balance?",
    "caption": "Check the outputs and record what the comparison leaves open.",
    "section": "draft",
    "points": [],
    "image": "evidence/scales",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "journal",
    "title": "A dated entry",
    "caption": "Use the index to reopen an older note.",
    "section": "archive",
    "points": [],
    "image": "specifications/record",
    "width": 768,
    "height": 512,
    "small": true
  },
  {
    "key": "desk",
    "title": "A question for your AI",
    "caption": "Prepare a prompt with the versions, the evidence and the open question.",
    "section": "ask",
    "points": [],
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
  "scopes": [
    "One edition",
    "Endpoints only",
    "Full interval",
    "Reading list"
  ],
  "roles": [
    "Developer",
    "Auditor",
    "Product owner"
  ],
  "groups": [
    [
      "Read",
      [
        1,
        2,
        4,
        12
      ]
    ],
    [
      "Compare",
      [
        5,
        6,
        13,
        14
      ]
    ],
    [
      "Evidence",
      [
        3,
        15,
        16,
        19
      ]
    ],
    [
      "Impact",
      [
        7,
        9,
        17,
        18
      ]
    ],
    [
      "Test",
      [
        8,
        10,
        11,
        20
      ]
    ],
    [
      "Share",
      [
        21,
        22,
        23,
        24
      ]
    ]
  ],
  "tasks": [
    {
      "id": 1,
      "title": "Explain this edition",
      "instruction": "Explain this edition in everyday language. Identify the main change and its limit. If this is a draft, keep it separate from published work.",
      "scope": "One edition",
      "fixedScope": false,
      "output": "Short explanation",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 2,
      "title": "Separate fact from interpretation",
      "instruction": "Distinguish reported observations, interpretations and the items that need independent verification.",
      "scope": "One edition",
      "fixedScope": false,
      "output": "Evidence table",
      "include": {
        "story": true,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 3,
      "title": "Find the source I need",
      "instruction": "For each claim, describe the exact primary evidence you would need to confirm it. Do not invent paths or links.",
      "scope": "One edition",
      "fixedScope": false,
      "output": "Review checklist",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 4,
      "title": "Question the headline",
      "instruction": "Challenge the headline with two questions. Offer a more precise title based on the supplied note.",
      "scope": "One edition",
      "fixedScope": false,
      "output": "Short explanation",
      "include": {
        "story": true,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 5,
      "title": "Compare two versions",
      "instruction": "Compare only the selected endpoints. Describe what each edition adds, what differs and what remains uncertain.",
      "scope": "Endpoints only",
      "fixedScope": true,
      "output": "Evidence table",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 6,
      "title": "Trace the full interval",
      "instruction": "Build a chronological reading of the supplied interval. Distinguish the baseline from each subsequent note and identify gaps.",
      "scope": "Full interval",
      "fixedScope": true,
      "output": "Timeline",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 7,
      "title": "Check compatibility assumptions",
      "instruction": "Separate editorial changes from possible runtime changes. Identify what the versioned specification must establish before any migration advice.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Review checklist",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 8,
      "title": "Find what the notes omit",
      "instruction": "Identify the most consequential fact missing from the interval and a practical way to check it.",
      "scope": "Full interval",
      "fixedScope": true,
      "output": "Evidence table",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 9,
      "title": "Prepare a role-specific review",
      "instruction": "Turn these notes into three review questions for my selected role. State what evidence would answer each.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Review checklist",
      "include": {
        "story": false,
        "questions": true,
        "role": true,
        "split": false,
        "checklist": false
      },
      "requires": [
        "role"
      ]
    },
    {
      "id": 10,
      "title": "Explain the split",
      "instruction": "Check both splits field by field. Explain when they agree and when the same total hides different shares. Write a language-neutral acceptance example. Neither result is tied to a version.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Given / When / Then",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": true,
        "checklist": false
      },
      "requires": [
        "split"
      ]
    },
    {
      "id": 11,
      "title": "Review my checklist",
      "instruction": "Inspect this self-reported checklist. Identify unresolved work and suggest the next check. Treat checked items as unverified.",
      "scope": "Full interval",
      "fixedScope": true,
      "output": "Review checklist",
      "include": {
        "story": false,
        "questions": true,
        "role": true,
        "split": false,
        "checklist": true
      },
      "requires": [
        "checklist"
      ]
    },
    {
      "id": 12,
      "title": "Ask my own question",
      "instruction": "Answer my question using the supplied context. Make uncertainty explicit.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Short explanation",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": [
        "question"
      ]
    },
    {
      "id": 13,
      "title": "Compare saved editions",
      "instruction": "Compare only the saved editions, in chronological order. Point out gaps without inferring the content of omitted versions.",
      "scope": "Reading list",
      "fixedScope": true,
      "output": "Evidence table",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": [
        "twoSavedEditions"
      ]
    },
    {
      "id": 14,
      "title": "Trace a claim across notes",
      "instruction": "Choose one claim and trace it through the supplied editions. For each note, show whether it supports, qualifies or does not mention that claim.",
      "scope": "Full interval",
      "fixedScope": true,
      "output": "Timeline",
      "include": {
        "story": true,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 15,
      "title": "Map evidence gaps",
      "instruction": "Map the claim, evidence type, missing proof and next check for each entry. Avoid inventing sources.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Evidence table",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 16,
      "title": "Challenge the interpretation",
      "instruction": "Offer a competing interpretation of the supplied account and a concrete check that could distinguish it.",
      "scope": "One edition",
      "fixedScope": false,
      "output": "Short explanation",
      "include": {
        "story": true,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 17,
      "title": "Plan a migration review",
      "instruction": "Build a conditional migration review plan. List what to verify before considering any code or data changes. Avoid claims of compatibility.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Review checklist",
      "include": {
        "story": false,
        "questions": true,
        "role": true,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 18,
      "title": "List questions for maintainers",
      "instruction": "Write three precise questions to the maintainers, tied to these notes. Explain which decision each answer would inform.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Questions",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 19,
      "title": "Prepare an audit trail",
      "instruction": "Prepare an audit worksheet with version, observation, interpretation, missing primary evidence and owner to consult.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Evidence table",
      "include": {
        "story": false,
        "questions": true,
        "role": true,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 20,
      "title": "Draft a regression test",
      "instruction": "Use the fictional split to draft a regression test for totals and named recipients. Show one non-discriminating input and one counterexample. Do not assign either implementation to a release.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Given / When / Then",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": true,
        "checklist": false
      },
      "requires": [
        "split"
      ]
    },
    {
      "id": 21,
      "title": "Brief the team",
      "instruction": "Write a short internal briefing. Separate editorial changes, open questions and next steps for the selected role.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Team briefing",
      "include": {
        "story": false,
        "questions": true,
        "role": true,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 22,
      "title": "Write a customer FAQ",
      "instruction": "Draft an internal customer FAQ with plain answers and explicit uncertainties. Do not announce a release or make product guarantees.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "FAQ",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 23,
      "title": "Summarize unresolved decisions",
      "instruction": "Summarize decisions left open in these notes. Prioritize them by the impact of a wrong assumption.",
      "scope": "Full interval",
      "fixedScope": false,
      "output": "Review checklist",
      "include": {
        "story": false,
        "questions": true,
        "role": false,
        "split": false,
        "checklist": false
      },
      "requires": []
    },
    {
      "id": 24,
      "title": "Prepare a handoff",
      "instruction": "Prepare a handoff using the role and self-reported checklist. Separate items marked by the reader from outstanding work and missing proof.",
      "scope": "Full interval",
      "fixedScope": true,
      "output": "Team briefing",
      "include": {
        "story": false,
        "questions": true,
        "role": true,
        "split": false,
        "checklist": true
      },
      "requires": [
        "checklist"
      ]
    }
  ]
}
