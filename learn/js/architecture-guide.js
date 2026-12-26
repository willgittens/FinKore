// SPDX-License-Identifier: MPL-2.0
// Editorial reading paths. Layer numbers follow the visible selector order.
export const layers = [
  {
    "layer": "CoreDoc",
    "role": "Principle",
    "question": "What must stay true?",
    "reading": "Allocation must preserve the original amount. If two cents go in, exactly two cents must come out. That still leaves a question. Who gets each cent?",
    "linkLabel": "CORE-001.4",
    "href": "coredoc.html#core-001-4",
    "summary": "State the obligation to conserve value."
  },
  {
    "layer": "Specifications",
    "role": "Rule",
    "question": "Who gets the spare cents?",
    "reading": "With weights 2, 1, 2 the exact shares are 0.8¢, 0.4¢ and 0.8¢. After taking whole cents, distribute the two remaining cents to the first two positions in order.",
    "linkLabel": "Money / Allocation",
    "href": "spec-money-allocation.html#money-allocation-010",
    "summary": "Define the order of the residual allocation."
  },
  {
    "layer": "Conformance",
    "role": "Portable case",
    "question": "What can we actually check?",
    "reading": "For USD 0.02 and weights [2, 1, 2], expect [0.01, 0.01, 0.00] in USD. Keep the third position and check the original amount and currency after the call.",
    "linkLabel": "See conformance cases",
    "href": "conformance.html",
    "summary": "Publish a portable input and expected observations."
  },
  {
    "layer": "Your system",
    "role": "Execution",
    "question": "Where does the code run?",
    "reading": "Your team passes the input to its allocation function, records what came back and compares it with the expectation. Keep the expected values out of the function call.",
    "linkLabel": "Consumer guide",
    "href": "https://github.com/willgittens/FinKore/blob/main/conformance/consumer-guide.md",
    "summary": "Implement locally, run the operation and capture observations."
  },
  {
    "layer": "Agentic",
    "role": "Operation description",
    "question": "What does an agent need?",
    "reading": "The canonical operation description gives an agent a common vocabulary for the operation. Read the corresponding rule for its meaning and use the case to check an implementation.",
    "linkLabel": "Inspect Agentic",
    "href": "https://github.com/willgittens/FinKore/blob/main/agentic/operations.md",
    "summary": "Describe a canonical operation and its constraints."
  },
  {
    "layer": "Research & Evidence",
    "role": "Context",
    "question": "What prompted this question?",
    "reading": "A report of a misplaced cent can motivate a better test. Check the original observation, then look for the published rule before calling any behavior a violation.",
    "linkLabel": "Explore evidence",
    "href": "evidence.html",
    "summary": "Supply non-normative context for investigation."
  }
]

export const edges = [
  [0,1,"The principle preserves the sum. The specification answers the separate question of who receives the residual cents."],
  [0,2,"A portable example makes a principle observable for one input. Passing it cannot establish the principle for every possible split."],
  [0,3,"Your team decides where to enforce conservation and how to observe the original value after the operation."],
  [0,4,"An operation description identifies an action. The principle supplies the obligation that still applies when an agent requests it."],
  [0,5,"An observation can motivate a principle or challenge its scope. The published principle remains the place to check its wording."],
  [1,2,"The allocation rule assigns the leftover cents. The example fixes the weights and records the exact ordered amounts to expect."],
  [1,3,"The rule sets the behavior. Your team chooses an algorithm and verifies that it implements that behavior for the supported inputs."],
  [1,4,"An operation description helps identify the intended action. The specification settles the question of residual order."],
  [1,5,"A report can suggest a missing edge case. Check the relevant specification before judging the reported behavior."],
  [2,3,"Your test sends only the input to your implementation. It compares the observed result with the portable expectation afterward."],
  [2,4,"The operation description names the action. The portable case provides one concrete input and the observations to check."],
  [2,5,"A finding may inspire a regression case. Confirm the underlying requirement before proposing an expected result."],
  [3,4,"Your software controls execution, authorization and observation. A description of an operation cannot carry out those steps."],
  [3,5,"A published observation can suggest what to inspect in your own application. Reproduce the behavior before attributing a cause."],
  [4,5,"Research can flag ambiguous terminology. Check the canonical operation description before relying on an interpretation."]
]

export const handoffs = [
  {
    "layer": "CoreDoc",
    "team": "Product",
    "checklist": [
      "Confirm the source amount and currency.",
      "Agree on who receives residual cents.",
      "Document any product policy that differs from the specification."
    ],
    "publishedTitle": "A business rule",
    "teamTitle": "A product decision",
    "publishedNote": "Every cent in the original amount must survive the split.",
    "teamNote": "Decide whether this policy fits the promise made to sellers.",
    "forwardQuestion": "What must stay true?",
    "forwardExplanation": "A product owner can check the promise in plain language. Preserving the total is essential, but it does not tell Ana or Ben who gets a cent.",
    "reverseQuestion": "Did the total change?",
    "reverseExplanation": "Compare the original amount with the total paid. A balanced sum still leaves the order of the payouts open."
  },
  {
    "layer": "Specifications",
    "team": "Engineering",
    "checklist": [
      "Keep the original ordering of recipients.",
      "Preserve exact decimal amounts and scale.",
      "Keep the expected output separate from the operation input."
    ],
    "publishedTitle": "An allocation rule",
    "teamTitle": "A function you own",
    "publishedNote": "The rule assigns the leftover cents in a specified order.",
    "teamNote": "Keep the recipient order intact in the language your team uses.",
    "forwardQuestion": "How is the order decided?",
    "forwardExplanation": "The whole-cent shares leave two cents to assign. For this case, the first two positions receive one each. Sorting recipients by name or weight could change the result.",
    "reverseQuestion": "Which order reached the function?",
    "reverseExplanation": "Inspect the ordered weights before and after any sorting or filtering. Then compare the operation with the allocation specification."
  },
  {
    "layer": "Conformance",
    "team": "Testing",
    "checklist": [
      "Capture the original operand and returned values.",
      "Check success, count, currency and every ordered amount.",
      "Try an incorrect split with the same total and record the first difference."
    ],
    "publishedTitle": "A portable case",
    "teamTitle": "An observed result",
    "publishedNote": "One example pairs the input with the expected amounts.",
    "teamNote": "Run your operation in your own suite and capture what comes back.",
    "forwardQuestion": "What should a test record?",
    "forwardExplanation": "Pass only the input to the operation. Capture status, ordered payouts, currencies and the original operand after the call. Use the expected values for assertions.",
    "reverseQuestion": "Did the test capture all three entries?",
    "reverseExplanation": "Look at the raw output before the screen formats it. A missing position in a receipt alone cannot establish that the allocator dropped it."
  }
]

export const objectives = [
  {
    "label": "Explain a layer",
    "exampleQuestion": "What responsibility does this layer carry?",
    "instruction": "Explain the selected responsibilities in everyday language. Give one example and identify a decision left open.",
    "defaultFormat": "Short explanation"
  },
  {
    "label": "Compare layers",
    "exampleQuestion": "What changes between these layers?",
    "instruction": "Compare the decisions, artifacts and owners. Identify what each layer contributes and what it cannot establish.",
    "defaultFormat": "Comparison table"
  },
  {
    "label": "Follow the money",
    "exampleQuestion": "Which check explains this payout?",
    "instruction": "Follow the selected payout. Explain the sum, each position and the limit of each observation.",
    "defaultFormat": "Short explanation"
  },
  {
    "label": "Map the flow",
    "exampleQuestion": "How does the rule become a local test?",
    "instruction": "Draw a labelled flow of responsibilities. Distinguish references between documents from runtime calls. Keep Agentic and research off the execution path.",
    "defaultFormat": "Mermaid flowchart"
  },
  {
    "label": "Plan a review",
    "exampleQuestion": "Which decisions still belong to my team?",
    "instruction": "Assign one concrete review question to product, engineering and testing. Prioritize unchecked items where supplied.",
    "defaultFormat": "Review checklist"
  },
  {
    "label": "Challenge the finding",
    "exampleQuestion": "Would a correct total prove the split was right?",
    "instruction": "Challenge the inference. Separate an observed discrepancy from its possible causes. Say what evidence would change the conclusion.",
    "defaultFormat": "Given / When / Then"
  },
  {
    "label": "Explore Agentic",
    "exampleQuestion": "Can an operation description settle a payout dispute?",
    "instruction": "Distinguish canonical operation descriptions from rules and execution. Identify what an agent must check before suggesting an action.",
    "defaultFormat": "Comparison table"
  },
  {
    "label": "Check the evidence",
    "exampleQuestion": "When does a report justify a new case?",
    "instruction": "Separate observation, hypothesis, published rule and proposed test. Identify missing primary evidence.",
    "defaultFormat": "Decision memo"
  },
  {
    "label": "Compare payouts",
    "exampleQuestion": "Would the same assertion catch both outcomes?",
    "instruction": "Compare A and B against the expected result, in order. Separate conservation from position checks. Identify the smallest assertion that distinguishes them, or say if they are identical.",
    "defaultFormat": "Comparison table"
  },
  {
    "label": "Trace a discrepancy",
    "exampleQuestion": "Where should the investigation start?",
    "instruction": "Work backward from the selected output. Locate the first observable mismatch, if any. Distinguish a display issue from an operation or observation problem.",
    "defaultFormat": "Mermaid flowchart"
  },
  {
    "label": "Find coverage gaps",
    "exampleQuestion": "What can this case leave untested?",
    "instruction": "Build a traceability matrix. Limit any coverage claim to the supplied material. Propose a separate case for a missing behavior.",
    "defaultFormat": "Comparison table"
  },
  {
    "label": "Design a test",
    "exampleQuestion": "How would we verify the contract ourselves?",
    "instruction": "Write a language-neutral test with inputs, observations and assertions, including unchanged operand, count, currency, status and ordered amounts.",
    "defaultFormat": "Given / When / Then"
  },
  {
    "label": "Negative control",
    "exampleQuestion": "Would a broken split fail for the right reason?",
    "instruction": "Construct one minimally altered result. Explain which check should reject it and what other checks may still pass.",
    "defaultFormat": "Given / When / Then"
  },
  {
    "label": "Review policy",
    "exampleQuestion": "What if our product pays the largest share first?",
    "instruction": "Separate the product choice from the allocation rule. Use one discriminating example and describe how to document the difference.",
    "defaultFormat": "Decision memo"
  },
  {
    "label": "Assess a change",
    "exampleQuestion": "What breaks if the order changes?",
    "instruction": "Follow the impact of an ordering change through the selected materials. Identify the owner of each decision and a regression check.",
    "defaultFormat": "Review checklist"
  },
  {
    "label": "Decision memo",
    "exampleQuestion": "What can we sign off on today?",
    "instruction": "Summarize facts, assumptions, unsupported claims and next steps. Assign a reviewer and state what would reopen the decision.",
    "defaultFormat": "Decision memo"
  }
]

export const challenge = {
  "Counterexample": "Construct a minimal counterexample.",
  "Boundary condition": "Vary one assumption and predict a result at the boundary.",
  "Missing evidence": "Name the missing observation and state what is still supportable.",
  "Alternative explanation": "Compare two possible causes with a distinguishing observation.",
  "Disconfirming test": "Give an input, prediction and observation that would overturn the hypothesis."
}
