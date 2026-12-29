// SPDX-License-Identifier: MPL-2.0
// Editorial choices for the registered review. The complete report stays in Markdown.
export const ai = {
  "labels": {
    "note": "Margin reading",
    "trace": "Quick test",
    "both": "Paired question",
    "runs": "Runs A and B",
    "time": "Decision log",
    "claim": "Claim & verdict",
    "notes": "My private notes"
  },
  "challenges": [
    "Check the claim",
    "Change a premise",
    "Find a counterexample",
    "Review the method",
    "Check independence",
    "Find missing evidence"
  ],
  "depths": [
    "Brief",
    "Standard",
    "Detailed"
  ],
  "flags": [
    "Links",
    "Editorial reading",
    "Limits",
    "Test ideas"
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
  "audiences": [
    "General reader",
    "Software engineer",
    "Auditor",
    "Product owner",
    "Researcher"
  ],
  "tasks": [
    {
      "task": "Explain the review",
      "instruction": "Explain the selected observation in plain language. Define the control and give a new example.",
      "defaultFormat": "Short explanation",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Compare findings",
      "instruction": "Compare the selected findings. Identify what each establishes, what they share and what remains unresolved. Separate examples from professional evidence.",
      "defaultFormat": "Evidence table",
      "findings": 2,
      "requiresRuns": false
    },
    {
      "task": "Challenge our reading",
      "instruction": "Test the editorial interpretation against the stated scope. Give a counterexample and propose the smallest additional check that would resolve it.",
      "defaultFormat": "Short explanation",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Design an acceptance test",
      "instruction": "Propose a Given / When / Then acceptance test for each control. Include a negative case and identify visible evidence of the outcome.",
      "defaultFormat": "Given / When / Then",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Trace the evidence",
      "instruction": "Reconstruct the record trail step by step. Distinguish an observed event from an inference. State what the next record could establish.",
      "defaultFormat": "Evidence table",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Find missing records",
      "instruction": "List the missing records and explain which conclusion depends on each. Prioritize a single follow-up check.",
      "defaultFormat": "Review checklist",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Interview the reviewer",
      "instruction": "Draft three follow-up questions for a banking operations specialist. Explain what uncertainty each question addresses. Do not speak on the reviewer’s behalf.",
      "defaultFormat": "Interview guide",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Review my workflow",
      "instruction": "Ask me about my workflow first. Separate what the system actually records from what policy requires. Ask for anonymized examples only.",
      "defaultFormat": "Review checklist",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Map the evidence",
      "instruction": "Build a matrix of claims, source status, assumptions, limits and possible verification steps.",
      "defaultFormat": "Evidence table",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Check independence",
      "instruction": "Identify shared reports, authors and dependencies. Separate an illustrative argument from independent evidence. Flag unknown provenance.",
      "defaultFormat": "Evidence table",
      "findings": 2,
      "requiresRuns": false
    },
    {
      "task": "Reconcile disagreement",
      "instruction": "Identify the source of any disagreement. Check timing, policy, terminology and units before claiming a contradiction. State when there is no conflict.",
      "defaultFormat": "Evidence table",
      "findings": 2,
      "requiresRuns": false
    },
    {
      "task": "Draft a policy",
      "instruction": "Draft two alternative policies. Compare their tradeoffs on a boundary example and propose one acceptance test for each. Label them as proposals.",
      "defaultFormat": "Decision memo",
      "findings": 1,
      "requiresRuns": false
    },
    {
      "task": "Compare two runs",
      "instruction": "Compare the saved run A with the current run B, field by field. Separate entry identity, authorization and timing. Explain any unchanged total. If both runs match, say so and suggest a single change.",
      "defaultFormat": "Evidence table",
      "findings": 2,
      "requiresRuns": true
    },
    {
      "task": "Find a counterexample",
      "instruction": "Propose a minimal hypothetical counterexample that preserves the combined amount while breaking one control. Distinguish the two findings, show which assumption failed and propose observable evidence.",
      "defaultFormat": "Given / When / Then",
      "findings": 2,
      "requiresRuns": false
    },
    {
      "task": "Connect the controls",
      "instruction": "Draw the dependencies between the two controls. Separate the entry reference, request, decision, time and mandate. Mark missing links, without treating this model as a requirement from the reviewer.",
      "defaultFormat": "Mermaid flowchart",
      "findings": 2,
      "requiresRuns": false
    },
    {
      "task": "Write an audit memo",
      "instruction": "Write an audit memo on the two findings. Separate source statements, editorial scenarios, gaps and next checks. Distinguish a failed check from missing evidence. Do not claim certification.",
      "defaultFormat": "Decision memo",
      "findings": 2,
      "requiresRuns": false
    }
  ]
}
export const perspectives = [
  "Summary",
  "Our reading",
  "Limit",
  "Test idea"
]
export const props = [
  "summary",
  "reading",
  "limit",
  "test"
]
export const question = [
  "Which record links the request to the right entry?",
  "Can the record prove that the approver had authority?",
  "What is the smallest change that could expose a missing link?"
]
export const policy = "Fictional FinKore exercise. Entries 184 and 185 start at €70.00 each. Operator A requests a reduction of €7.00 on entry 184. The posting must match the request. A different person must approve strictly before 10:00. Missing evidence cannot confirm a check."
export const times = [
  "09:59",
  "10:00",
  "10:01"
]
export const targetLabels = [
  "Entry 184",
  "Entry 185",
  "ID missing"
]
export const actorLabels = [
  "Supervisor B",
  "Operator A",
  "Name missing"
]
export const claims = [
  {
    "text": "Both original entries were €70, so either one can be corrected.",
    "rationale": "No. Equal amounts can belong to distinct entries. Applying the correction to the wrong one could still leave the same total.",
    "check": "The original reference",
    "answer": "Contradicted"
  },
  {
    "text": "The adjustment names two different people, so it was authorized.",
    "rationale": "We can distinguish the roles. We still need the policy and the scope of the approver’s mandate at the time.",
    "check": "The approval policy",
    "answer": "Beyond scope"
  },
  {
    "text": "A reviewer can identify the entry that changed even if the approval record is missing.",
    "rationale": "Yes, if a reliable link to the original survives. Who authorized the change remains unresolved.",
    "check": "The recorded decision",
    "answer": "Supported"
  }
]
export const verdicts = [
  "Supported",
  "Beyond scope",
  "Contradicted"
]
export const artwork = {
  "human": [
    "A day in reconciliation",
    "An illustrative scene. A clerk checks a slip against the books. This is not a portrait.",
    "review-report/human"
  ],
  "box": [
    "The record behind the correction",
    "A reference connects a loose adjustment slip to one specific entry in the file.",
    "review-report/box"
  ],
  "correction": [
    "Tracing a correction",
    "An adjustment slip points back to the original line in the ledger.",
    "expert-reviews/correction"
  ],
  "investigate": [
    "Find the original",
    "The amount may match several entries. Look for an explicit link.",
    "article-index/investigate.webp"
  ],
  "compare": [
    "Find the decision",
    "Check the request and the decision against the same adjustment.",
    "search/compare.webp"
  ],
  "postings": [
    "Run the numbers",
    "A correct sum can coexist with missing records.",
    "evidence/postings.webp"
  ],
  "desk": [
    "Independent reading",
    "Separate a reviewer’s observations from the questions the editor proposes.",
    "architecture/research.webp"
  ],
  "scales": [
    "Weigh the conclusion",
    "A record can identify the approver. Check separately what that person was allowed to do.",
    "evidence/scales.webp"
  ],
  "clock": [
    "The minute that matters",
    "A signature needs a time. Which mandate was active when the decision was made?",
    "expert-reviews/clock"
  ],
  "interview": [
    "A conversation about practice",
    "An expert brings professional context to a concrete question.",
    "about/interview.webp"
  ]
}
export const features = {
  "er-0001-f06": {
    "title": "Which entry changed?",
    "topic": "Traceability",
    "art": "investigate",
    "summary": "A reconciliation team needs to connect a correction to the original accounting entry.",
    "reading": "Start with the adjustment. Can another operator find the exact transaction behind it, even when two amounts match?",
    "limit": "A matching amount alone cannot identify the original entry. The review does not prescribe a database design.",
    "test": "Create two €70 entries. Apply a €7 correction to the second and check which original the operator can retrieve.",
    "code": "Original entry",
    "story": "A clerk has two €70 entries on the same day. A €7 correction lands on the desk. The amount fits either entry. What would let another person find the right one?",
    "states": [
      "The slip shows −€7.00. Either entry could be the original.",
      "The slip names entry 184. That entry falls to €63. Entry 185 remains €70."
    ],
    "drawing": "correction",
    "headline": [
      "Two equal amounts.",
      "Which one changed?"
    ],
    "toggle": [
      "Amount only",
      "Reveal entry ID"
    ]
  },
  "er-0001-f09": {
    "title": "Who approved it?",
    "topic": "Authorization",
    "art": "compare",
    "summary": "An investigator needs to identify who requested the adjustment and who authorized it.",
    "reading": "Look for two recorded actions. A final status can hide who made the request and whose decision allowed it.",
    "limit": "Knowing both names cannot establish that the approver had authority at that time. The applicable policy still matters.",
    "test": "Keep the original entry linked. Remove the approval record and check whether an investigator can still reconstruct the decision.",
    "code": "Approval",
    "story": "A supervisor opens the adjustment history. The last line says “Approved”. Can the team still tell who requested the change and who made the decision?",
    "states": [
      "“Approved” describes an outcome. Both people are missing from the record.",
      "Operator A requested the adjustment. Supervisor B approved it. Was B authorized at that moment?"
    ],
    "drawing": "box",
    "headline": [
      "One adjustment.",
      "Who said yes?"
    ],
    "toggle": [
      "Status only",
      "Show both actors"
    ]
  }
}

// Additional readings follow the ID of each passage, including the three scope notes.
const readings = {
  'er-0001-f01': ['Completion','A receipt can exist before funds reach their destination.','Check which step the receipt confirms.','The account does not define settlement criteria.','Remove the remittance and inspect the state shown to the customer.'],
  'er-0001-f02': ['Eligibility','The payment document was accepted despite a restriction involving the amount and channel.','Compare the facts available before confirmation with the eligibility conditions.','The earlier rule and its code are unavailable.','Try the same amount through two channels with different restrictions.'],
  'er-0001-f03': ['Recovery','Differences between teller and account records sometimes required a check the following day.','Separate the initial outcome from the later repair.','The investigation does not establish a rejected FinKore operation.','Inspect the state immediately after a rejection and again after reconciliation.'],
  'er-0001-f04': ['Identity','Investigators compared journals, payment documents and movements to identify possible duplicates.','Track an attempt across systems by its identity.','Matching descriptions cannot establish an economic duplicate.','Compare two legitimate payments with a retry of the first payment.'],
  'er-0001-f05': ['Reversals','Partner departments handled cancellations and reversals. A processed entry could need an inverse movement.','Look at which earlier fact the later action affects.','The institution’s terms have no automatic mapping to Core operations.','Compare the records left by a cancellation and an inverse movement.'],
  'er-0001-f07': ['Approval scope','Management authorized batches prepared with accounts, cost centers, amounts and descriptions.','Identify the facts covered by the decision.','The account does not explain changes before execution.','Change one batch amount after approval and check which version was authorized.'],
  'er-0001-f08': ['Accounting dates','The account mentions backdated adjustments.','Distinguish the accounting date from the time of the event.','This observation establishes neither rewriting nor preservation of history.','Compare the recorded event time with its effective accounting date.'],
  'er-0001-f10': ['Availability','Routine report access covered up to 90 days, with later recovery possible.','Check the retrieval path after the routine window.','The window does not establish deletion or a retention obligation.','Request an older report through both retrieval paths.'],
  'er-0001-f11': ['External facts','An authorized discrepancy still required movements and a cash transport document to explain it.','Identify which fact depends on another department.','Authorization alone cannot prove a physical quantity.','Remove the transport document and list which conclusions remain possible.'],
  'er-0001-f12': ['Scope','The participant discusses daily operations, acceptance testing and pilots within a limited professional scope.','Separate one professional account from broader claims.','The consultation is neither a sample of institutions nor an implementation assessment.','Identify a claim that needs independent observation at a second institution.']
}

export function createReport(publication) {
  const {id,findings}=publication
  const banking=id==='ER-0001'
  const points={}
  for(const finding of findings) {
    const key=finding.id
    if(points[key]) throw Error('Repeated finding '+key)
    const [code,summary,reading,limit,test]=banking && readings[key] || []
    points[key]={
      code:code||key,topic:code||'Finding',summary:summary||finding.title,
      reading:reading||'Which record supports this finding?',
      limit:limit||'Check the scope of the original passage before drawing a conclusion.',
      test:test||'Identify a record that could disprove this interpretation.',
      ...finding,...(banking && features[key])
    }
  }
  const highlights=banking?Object.keys(features).filter(key=>points[key]):[]
  const all=Object.keys(points)
  const pair=[...new Set([...highlights,...all])].slice(0,2)
  return {...publication,points,all,highlights,pair,exercise:highlights.length===2}
}

export const samePair=(report,ids)=>report.exercise && ids.length===2 && report.highlights.every(id=>ids.includes(id))
export const questionsFor=(report,ids)=>samePair(report,ids)?question:[
  'Which record supports each finding?',
  'Which conclusion goes beyond this report?',
  'What observation would distinguish these two interpretations?'
]
export const initialRuns=()=>({A:{entry:'Entry 184',actor:'Supervisor B',time:'09:59'},B:{entry:'Entry 185',actor:'Supervisor B',time:'09:59'}})
export function startReading(report) {
  const ids=[...report.pair]
  return {report,pair:ids,margin:ids[0],notebook:ids[0],lenses:{},revealed:{},lens:0,q:0,
    ...initialRuns(),claim:0,votes:{},notes:{},drafts:new Map(),
    editor:{ids:[...ids],task:ids.length>1?1:0,attach:[],angle:ai.challenges[0],claim:'',ask:'',
      language:ai.languages[0],audience:ai.audiences[0],depth:'Standard',format:ai.tasks[ids.length>1?1:0].defaultFormat,flags:ai.flags.slice(0,3)}}
}

