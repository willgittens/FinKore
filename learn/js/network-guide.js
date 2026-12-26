// SPDX-License-Identifier: MPL-2.0
// Editorial selections for participation, oral history and private draft preparation.
import {languages} from './article.js'

export const guide={
  languages,
  paths:[
    {
      "name": "Join a discussion",
      "title": "What would settle the question?",
      "art": {
        "file": "about/developer",
        "alt": "An engineer compares receipts"
      },
      "goal": 1,
      "action": "Explore the question",
      "dest": "featured"
    },
    {
      "name": "Review a rule",
      "title": "What would you ask to see?",
      "text": "An expense changes after approval. Which version did the reviewer see? Read the approval principle, name one assumption and bring an example that could change the conclusion.",
      "href": "coredoc.html#core-004",
      "link": "Read the principle",
      "art": {
        "file": "about/ledger",
        "alt": "A magnifying glass over a ledger"
      },
      "goal": 4,
      "action": "Prepare a review",
      "dest": "write"
    },
    {
      "name": "Share a story",
      "title": "Which decision outlived the code?",
      "text": "Recall one moment when a deadline, a batch job or a change in policy shaped a decision. Read an interview, then offer a short, anonymized introduction for the Legacy Archive.",
      "href": "legacy-001-elaine-richardson.html",
      "link": "Read an interview",
      "art": {
        "file": "network/history",
        "alt": "A woman recording an oral history"
      },
      "goal": 6,
      "action": "Start your story",
      "dest": "story"
    },
    {
      "name": "Bring evidence",
      "title": "Can someone repeat your check?",
      "text": "Pick a published observation. Bring a source, its version, the inputs and what you observed. Describe one limitation so another reader knows how far the result travels.",
      "href": "evidence.html",
      "link": "Explore the research",
      "art": {
        "file": "architecture/research",
        "alt": "A researcher in an archive"
      },
      "goal": 8,
      "action": "Bring a source",
      "dest": "write"
    }
  ],
  stories:[
    {
      "name": "The setting",
      "title": "What was the team trying to do?",
      "help": "Start with the business task. A colleague should be able to follow the story without knowing your job titles or tools.",
      "sample": "We had to close the day before the next batch began.",
      "goal": 6
    },
    {
      "name": "The decision",
      "title": "Which choice mattered most?",
      "help": "Recall the constraint and the alternative the team considered. What made the choice difficult at the time?",
      "sample": "We delayed the export until we could confirm the previous job had finished.",
      "goal": 9
    },
    {
      "name": "The lesson",
      "title": "What should the next team check?",
      "help": "Give the next maintainer one useful question. Mark any details you remember only approximately.",
      "sample": "Which other job still depends on this file arriving in order?",
      "goal": 13
    }
  ],
  interviews:[
    {
      "key": "elaine",
      "text": "Who else relies on the output of an overnight job? Elaine’s account of batch dependencies raises a question for any team replacing an old system."
    },
    {
      "key": "otilia",
      "text": "Otilia recalls changing banking software during the Collor Plan in Brazil. What should the next team know about decisions made under pressure?"
    }
  ],
  checklist:[
    "I separated my observation from my interpretation.",
    "I included a source or a repeatable example.",
    "I removed names and private details."
  ],
  contributions:[
    {
      "name": "Rule review",
      "goal": 4
    },
    {
      "name": "Test case",
      "goal": 11
    },
    {
      "name": "Research note",
      "goal": 8
    },
    {
      "name": "Discussion",
      "goal": 1
    }
  ],
  topics:[
    {
      "key": "participation",
      "order": 0,
      "label": "Participation",
      "notes": "People can raise a question, offer a story, challenge a rule or bring a repeatable example. Community discussions are public.",
      "href": "https://github.com/willgittens/FinKore/discussions"
    },
    {
      "key": "audit",
      "order": 1,
      "label": "Audit",
      "art": {
        "file": "about/ledger",
        "alt": "A magnifying glass over a ledger"
      }
    },
    {
      "key": "accounting",
      "order": 2,
      "label": "Accounting",
      "art": {
        "file": "about/balance",
        "alt": "Scales with a receipt and coins"
      }
    },
    {
      "key": "engineering",
      "order": 3,
      "label": "Engineering",
      "art": {
        "file": "about/desk",
        "alt": "A laptop on a workbench"
      }
    },
    {
      "key": "support",
      "order": 4,
      "label": "Support",
      "art": {
        "file": "about/developer",
        "alt": "An engineer compares receipts"
      }
    },
    {
      "key": "elaine",
      "order": 5,
      "label": "Elaine Richardson",
      "notes": "Her Legacy Archive interview covers dependencies between batch jobs.",
      "href": "legacy-001-elaine-richardson.html"
    },
    {
      "key": "otilia",
      "order": 6,
      "label": "Otilia Borges",
      "notes": "Her Legacy Archive interview recalls banking software changes during the Collor Plan in Brazil.",
      "href": "legacy-002-otilia-borges.html"
    },
    {
      "key": "research",
      "order": 8,
      "label": "Research",
      "notes": "An observation needs an inspectable source, context and limits. It can motivate a question.",
      "href": "evidence.html"
    }
  ],
  objectives:[
    {
      "label": "Find my role",
      "question": "What could I contribute from my day job?",
      "instruction": "Ask about my experience, then suggest one small contribution and a way to prepare it.",
      "format": 0,
      "passage": 1
    },
    {
      "label": "Draft a reply",
      "question": "How can I add a useful question to this discussion?",
      "instruction": "Draft a short public reply. Separate what is known, what is missing and one question for a practitioner.",
      "format": 1,
      "passage": 3
    },
    {
      "label": "Compare perspectives",
      "question": "What would each person need to see?",
      "instruction": "Compare the perspectives, the records each would request and what no one could conclude alone.",
      "format": 2,
      "passage": 3
    },
    {
      "label": "Ask an auditor",
      "question": "What should an auditor verify in this case?",
      "instruction": "Propose three plain-language questions for an auditor. Explain what each answer could establish.",
      "format": 3,
      "passage": 3
    },
    {
      "label": "Review a rule",
      "question": "What assumption should a reviewer challenge?",
      "instruction": "Compare the stated behavior with the example. Identify one ambiguity and pose one precise review question.",
      "format": 4,
      "passage": 6
    },
    {
      "label": "Challenge a claim",
      "question": "What evidence could overturn this claim?",
      "instruction": "Construct a plausible alternative explanation. Describe the minimum evidence that could distinguish it.",
      "format": 4,
      "passage": 2
    },
    {
      "label": "Prepare a story",
      "question": "Which detail would help the next maintainer?",
      "instruction": "Ask three open interview questions. Preserve the speaker’s own account and mark any uncertain details.",
      "format": 3,
      "passage": 4
    },
    {
      "label": "Check my draft",
      "question": "Is my note ready for another reader?",
      "instruction": "Review the draft for clarity, evidence gaps and identifying details. Ask for the text if no draft is supplied.",
      "format": 4,
      "passage": 6
    },
    {
      "label": "Bring evidence",
      "question": "What would make this observation repeatable?",
      "instruction": "Build a short research note with a source, version, context, result and limitations. Use blanks for missing facts.",
      "format": 5,
      "passage": 6
    },
    {
      "label": "Trace a decision",
      "question": "How can I explain the choice we made?",
      "instruction": "Separate the original constraint, alternatives, decision and consequences. Do not invent motivations.",
      "format": 6,
      "passage": 4
    },
    {
      "label": "Compare interviews",
      "question": "What could these two accounts teach a team today?",
      "instruction": "Compare the circumstances, then suggest one follow-up question for each interview. Label your inferences.",
      "format": 2,
      "passage": 5
    },
    {
      "label": "Propose a test",
      "question": "What would a test that checks only the total miss?",
      "instruction": "Describe a reproducible case with inputs, expected observations and one contrasting result. Explain which difference the check catches.",
      "format": 7,
      "passage": 6
    },
    {
      "label": "Bridge two roles",
      "question": "Where do these two teams need a shared record?",
      "instruction": "Write a handover that states what is known, what remains unclear and which question the next team should answer.",
      "format": 2,
      "passage": 3
    },
    {
      "label": "Preserve a lesson",
      "question": "What might be lost when the system changes?",
      "instruction": "Create a short handover for the next maintainer. Mark the assumptions they should verify.",
      "format": 6,
      "passage": 4
    },
    {
      "label": "Check privacy",
      "question": "What details could identify a customer or employer?",
      "instruction": "Suggest safe substitutions without repeating any identifiers. If there is no draft, provide a checklist. Do not promise anonymity.",
      "format": 4,
      "passage": 7
    },
    {
      "label": "Introduce myself",
      "question": "How can I offer my experience to the project?",
      "instruction": "Draft a two-sentence invitation to discuss a topic. Use placeholders for my experience. Avoid personal or client details.",
      "format": 1,
      "passage": 1
    }
  ],
  formats:[
    "Short explanation",
    "Discussion reply",
    "Comparison table",
    "Interview guide",
    "Review checklist",
    "Research note",
    "Story outline",
    "Given / When / Then"
  ],
  passages:[
    "No passage",
    "Participation path",
    "Featured question",
    "Professional perspective",
    "Story prompt",
    "Legacy Archive",
    "Contribution example",
    "Review checklist"
  ],
  flags:[
    "Include topic notes",
    "Include the selected passage",
    "Include the featured scenario",
    "Include source links",
    "Connect the selected topics",
    "Ask a follow-up question",
    "Include my story draft",
    "Include my contribution draft"
  ],
  angles:[
    {
      "label": "Counterexample",
      "instruction": "Suggest the smallest contrary case."
    },
    {
      "label": "Hidden assumption",
      "instruction": "Change one hidden assumption."
    },
    {
      "label": "Missing evidence",
      "instruction": "Name the missing observation that matters most."
    },
    {
      "label": "Scope of the claim",
      "instruction": "Explain precisely where this conclusion stops."
    },
    {
      "label": "Alternative explanation",
      "instruction": "Compare two possible explanations."
    },
    {
      "label": "Disconfirming test",
      "instruction": "State what observation would change the conclusion."
    }
  ]
}
