// SPDX-License-Identifier: MPL-2.0
// Editorial selections only. Numeric references follow the Money index order.
export const operations = [
  {
    "id": "finkore.money.allocate",
    "label": "Allocate",
    "intent": "Share one amount",
    "question": "Who gets the spare cents?",
    "example": "USD 0.02 · weights [2, 1, 2]",
    "explanation": "Record the ordered weights and scale. The recipient list must keep its order, including any zero amount.",
    "specLabel": "Allocation",
    "suggestedComparison": 1,
    "clarify": "Amount and currency, ordered recipients, weights and scale",
    "resultShape": "One amount per recipient, in order",
    "illustrativeResult": "USD 0.01 / 0.01 / 0.00",
    "review": "Check the sum and each position. Keep the final zero.",
    "requirement": "MONEY-ALLOCATION-010"
  },
  {
    "id": "finkore.money.divide",
    "label": "Divide",
    "intent": "Find a quotient",
    "question": "Is the caller asking for a single quotient?",
    "example": "USD 12.00 divided by 3",
    "explanation": "A non-zero divisor gives one quotient. A non-terminating result requires explicit rounding. Division cannot assign a remainder to sellers.",
    "specLabel": "Arithmetic",
    "suggestedComparison": 0,
    "clarify": "Amount and currency, divisor and precision policy",
    "resultShape": "One quotient",
    "illustrativeResult": "USD 4.00",
    "review": "Try a divisor that leaves a remainder. Ask which precision policy applies.",
    "requirement": "MONEY-ARITHMETIC-005"
  },
  {
    "id": "finkore.money.round",
    "label": "Round",
    "intent": "Set a precision",
    "question": "Which rounding policy applies?",
    "example": "USD 1.005 to two places",
    "explanation": "A scale tells us how many decimal places to keep. A tie still needs a rounding mode.",
    "specLabel": "Rounding",
    "suggestedComparison": 7,
    "clarify": "Amount and currency, target scale and rounding mode",
    "resultShape": "One rounded amount",
    "illustrativeResult": "USD 1.00 with half even at scale 2",
    "review": "Change the tie-breaking mode and compare the last digit.",
    "requirement": "MONEY-ROUNDING-001"
  },
  {
    "id": "finkore.money.compare",
    "label": "Compare",
    "intent": "Check relative value",
    "question": "Are the amounts comparable?",
    "example": "USD 7.00 versus USD 7.0",
    "explanation": "Check both currencies and distinguish numerical equality from the way each decimal was written.",
    "specLabel": "Comparison",
    "suggestedComparison": 1,
    "clarify": "Two monetary values with their currencies",
    "resultShape": "LESS, EQUAL or GREATER",
    "illustrativeResult": "EQUAL · same numeric value in USD",
    "review": "Keep the numeric comparison separate from a check of the original strings.",
    "requirement": "MONEY-COMPARISON-002"
  },
  {
    "id": "finkore.money.add",
    "label": "Add",
    "intent": "Combine amounts",
    "question": "Can these amounts share a total?",
    "example": "USD 7.00 plus USD 3.00",
    "explanation": "Check the currency on both amounts. If they differ, ask for a separate, explicit conversion decision.",
    "specLabel": "Arithmetic",
    "suggestedComparison": 5,
    "clarify": "Two amounts and their currencies",
    "resultShape": "One combined amount",
    "illustrativeResult": "USD 10.00",
    "review": "Check both currencies before interpreting the sum.",
    "requirement": "MONEY-ARITHMETIC-001"
  },
  {
    "id": "finkore.money.subtract",
    "label": "Subtract",
    "intent": "Find a difference",
    "question": "Which amount comes first?",
    "example": "USD 7.00 less USD 3.00",
    "explanation": "Preserve the order of the operands. Reversing them changes the sign of the difference.",
    "specLabel": "Arithmetic",
    "suggestedComparison": 6,
    "clarify": "Two ordered amounts and their currencies",
    "resultShape": "One signed difference",
    "illustrativeResult": "USD 4.00",
    "review": "Reverse the operands. Does the sign change?",
    "requirement": "MONEY-ARITHMETIC-002"
  },
  {
    "id": "finkore.money.negate",
    "label": "Negate",
    "intent": "Change the sign",
    "question": "Is a sign change the whole request?",
    "example": "The opposite of USD 7.00",
    "explanation": "A negative amount can represent an adjustment. A sign change alone does not reverse a posted transaction.",
    "specLabel": "Arithmetic",
    "suggestedComparison": 5,
    "clarify": "One amount with its currency",
    "resultShape": "The opposite signed amount",
    "illustrativeResult": "USD −7.00",
    "review": "Apply the sign change twice and check the original value.",
    "requirement": "MONEY-ARITHMETIC-003"
  },
  {
    "id": "finkore.money.multiply",
    "label": "Multiply",
    "intent": "Scale an amount",
    "question": "What does the factor represent?",
    "example": "USD 7.00 multiplied by 3",
    "explanation": "Keep the monetary value distinct from the scalar. Check how precision is handled if the product has additional decimal places.",
    "specLabel": "Arithmetic",
    "suggestedComparison": 8,
    "clarify": "An amount and a numeric factor",
    "resultShape": "One scaled amount",
    "illustrativeResult": "USD 21.00",
    "review": "Test the identity factor 1 and a fractional factor.",
    "requirement": "MONEY-ARITHMETIC-004"
  },
  {
    "id": "finkore.money.applyrate",
    "label": "Apply rate",
    "intent": "Use a stated rate",
    "question": "How is the rate expressed?",
    "example": "EUR 10.00 · DECIMAL rate 1.10",
    "explanation": "An exact decimal or percentage rate scales an amount in its original currency. A request to change currencies needs a separate policy.",
    "specLabel": "Rates",
    "suggestedComparison": 7,
    "clarify": "Amount, currency, rate kind and exact value, plus any explicit rounding",
    "resultShape": "One monetary amount in the original currency",
    "illustrativeResult": "EUR 11.00 at the illustrative decimal rate",
    "review": "Check the rate representation and original currency. A rate of 1.10% differs from a decimal factor of 1.10.",
    "requirement": "MONEY-RATE-003"
  }
]

export const differences = [
  [0,1,"One quotient answers a division question. An allocation must also place each remaining cent with a recipient."],
  [0,2,"Rounding each share separately can lose the total. Allocation also has to account for every residual unit."],
  [0,3,"Comparing payouts can identify the larger one. Only the allocation rule explains who should receive each share."],
  [0,4,"Adding the payouts checks conservation. It cannot show whether Ben received his cent."],
  [0,5,"A difference can reveal an unpaid balance. It cannot determine who receives the next cent."],
  [0,6,"Changing a sign does not specify how to distribute an amount. Ask whether a split or a sign change was requested."],
  [0,7,"Multiplication can produce a weighted numerator. Allocation still has to resolve the whole-cent shares in order."],
  [0,8,"A rate scales the source in its own currency. Allocation distributes a source among recipients. Check which amount should be distributed."],
  [1,2,"A quotient can need rounding. Confirm the point at which the policy applies to avoid rounding twice."],
  [1,3,"A comparison answers which is greater. Division gives a quotient and needs a divisor."],
  [1,4,"A sum gives a combined amount. A quotient needs an explicit divisor."],
  [1,5,"Subtraction measures a difference. Division changes the magnitude by a factor."],
  [1,6,"Dividing by a negative number can change both sign and magnitude. Negation changes the sign alone."],
  [1,7,"Dividing by a factor and multiplying by its rounded reciprocal need not give the same result."],
  [1,8,"Division needs a non-zero divisor. Rate application multiplies by a declared decimal or percentage rate."],
  [2,3,"Rounding before comparison can hide a difference. Decide whether to compare the original values or the displayed amounts."],
  [2,4,"Rounding each item before adding can differ from rounding the final sum. Ask which total is contractual."],
  [2,5,"Rounding two operands before subtraction can change a small difference. Keep the original values for review."],
  [2,6,"For a directed rounding mode, changing a sign before rounding can affect the result. Check the policy first."],
  [2,7,"A fractional factor can create extra digits. Identify the point where rounding is allowed."],
  [2,8,"A rate can produce a fractional minor unit. Check the target scale and the point at which to round."],
  [3,4,"A numerical comparison establishes an order. Addition produces a monetary total."],
  [3,5,"A signed difference can reveal how far apart values are. A comparison only needs their ordering."],
  [3,6,"Negating amounts can reverse their order. Decide which values the user intended to compare."],
  [3,7,"A factor changes an amount. A comparison only reports its relation to another value."],
  [3,8,"Comparison needs compatible currencies. Applying a rate cannot make different currencies compatible."],
  [4,5,"The same operands give a sum or an ordered difference. Clarify the intended effect of the second amount."],
  [4,6,"A sign change may be useful before a sum, but neither operation alone describes a business reversal."],
  [4,7,"Adding three equal amounts can resemble multiplication by three. Distinguish a list of amounts from a scalar."],
  [4,8,"Addition combines compatible amounts. Applying a rate scales one amount and preserves its currency."],
  [5,6,"Negating one value changes its sign. Subtraction needs two values in a declared order."],
  [5,7,"A discount can involve both a factor and a deduction. Identify whether the requested result is the discount or the balance."],
  [5,8,"A deduction and a percentage are different inputs. Check whether the request asks for the rate amount or a balance after subtraction."],
  [6,7,"Multiplication by minus one can resemble negation. A general multiplier can also change the magnitude."],
  [6,8,"Negation reverses the sign. Applying a negative rate can also change the magnitude."],
  [7,8,"A scalar and a rate can look like the same number. A rate declares a decimal or percentage representation. Both operations preserve currency."]
]

export const conversations = [
  {
    "scenario": "Split",
    "candidate": 0,
    "title": "Split it fairly.",
    "intro": "A seller asks an agent to share two cents. Does “fairly” mean equal shares, or should the weights of each seller count?",
    "request": "Split USD 0.02 among Ana, Ben and Cam.",
    "steps": [
      {
        "question": "How should the amount be shared?",
        "assumption": "Assume equal shares",
        "clarification": "Ask for the weights",
        "customerReply": "Use weights 2, 1 and 2.",
        "hint": "Equal shares would introduce a policy the seller never chose."
      },
      {
        "question": "Which seller gets each weight?",
        "assumption": "Sort by weight",
        "clarification": "Confirm the order",
        "customerReply": "Use Ana, Ben, Cam in that order. Keep two decimal places.",
        "hint": "Sorting can move a residual cent to a different seller. Keep the requested order."
      }
    ],
    "summary": "USD 0.02 · scale 2 · Ana 2, Ben 1, Cam 2",
    "nextCheck": "Check the allocation rule and preserve every position, even when a payout is zero."
  },
  {
    "scenario": "Round",
    "candidate": 2,
    "title": "Round it for me.",
    "intro": "A price has three decimal places. The instruction gives no target precision and says nothing about a tie.",
    "request": "Round USD 1.005.",
    "steps": [
      {
        "question": "How many decimal places?",
        "assumption": "Assume two",
        "clarification": "Ask for the scale",
        "customerReply": "Keep two decimal places.",
        "hint": "The number of decimal places is a choice. A currency alone cannot set the target scale."
      },
      {
        "question": "How should an exact tie be handled?",
        "assumption": "Pick a default",
        "clarification": "Ask for the mode",
        "customerReply": "Use half even for this example.",
        "hint": "A default silently decides how to break a tie. Confirm the mode."
      }
    ],
    "summary": "USD 1.005 · scale 2 · half even",
    "nextCheck": "Check the rounding policy against the specification. A different mode could change the last cent."
  },
  {
    "scenario": "Convert",
    "candidate": 8,
    "title": "Convert this price.",
    "intro": "A buyer wants a conversion. Which currency, which rate and which direction should the agent use?",
    "request": "Convert EUR 10.00.",
    "steps": [
      {
        "question": "What is the target currency?",
        "assumption": "Assume dollars",
        "clarification": "Ask for the currency",
        "customerReply": "The target is USD.",
        "hint": "A currency symbol can be ambiguous. Confirm the target."
      },
      {
        "question": "Which rate and direction should apply?",
        "assumption": "Invent a rate",
        "clarification": "Ask for the rate",
        "customerReply": "Use the supplied example rate of 1.10 USD per EUR.",
        "hint": "An invented quote has no source or agreed direction. Ask for the terms."
      }
    ],
    "summary": "EUR 10.00 · 1.10 USD per EUR · target USD",
    "nextCheck": "The quote is illustrative. Apply rate preserves EUR. A conversion to USD needs a separate application policy outside this operation."
  }
]

export const proposals = [
  {
    "name": "Wrong split",
    "illustrativeCents": [
      2,
      0,
      0
    ],
    "summary": "A sum-only check would accept this.",
    "reading": "Ana has Ben’s cent. Inspect the input order and check the returned amounts position by position."
  },
  {
    "name": "Missing zero",
    "illustrativeCents": [
      1,
      1
    ],
    "summary": "Cam is missing from the list.",
    "reading": "Compare the original result with the displayed receipt. A hidden zero and an absent position can look identical."
  },
  {
    "name": "Extra cent",
    "illustrativeCents": [
      1,
      1,
      1
    ],
    "summary": "Three cents came out of two.",
    "reading": "Recompute the sum and compare it with the original operand. The output alone cannot tell us why it changed."
  },
  {
    "name": "Expected",
    "illustrativeCents": [
      1,
      1,
      0
    ],
    "summary": "The illustrated amounts match.",
    "reading": "The ordered amounts match this example. You still need to observe status, currencies and the original operand in the actual implementation."
  }
]

export const objectives = [
  {
    "label": "Explain the operation",
    "starterQuestion": "What does this operation describe?",
    "instruction": "Explain the intended behavior in plain language. Distinguish the operation description from application policy, authorization and execution.",
    "defaultFormat": "Short explanation",
    "minimumOperations": 1
  },
  {
    "label": "Compare operations",
    "starterQuestion": "Which operation fits this request?",
    "instruction": "Compare the selected operations, the inputs a reader must clarify, the result shape and one example where choosing the wrong verb would matter.",
    "defaultFormat": "Comparison table",
    "minimumOperations": 2
  },
  {
    "label": "Ask for clarification",
    "starterQuestion": "What should the agent ask next?",
    "instruction": "Identify only the missing facts. Ask a single useful follow-up without guessing a policy. If the example is clear, explain what still needs local review.",
    "defaultFormat": "Short explanation",
    "minimumOperations": 1
  },
  {
    "label": "Trace to Specifications",
    "starterQuestion": "Which rule supports this interpretation?",
    "instruction": "Follow the operation to the specification and a case if one is supplied. Distinguish editorial guidance from requirements. Flag references that need checking.",
    "defaultFormat": "Comparison table",
    "minimumOperations": 1
  },
  {
    "label": "Map the flow",
    "starterQuestion": "How does the instruction reach a test?",
    "instruction": "Draw the supplied decision path in its reading direction. Label the owner of each decision and distinguish document references from calls in the application.",
    "defaultFormat": "Mermaid flowchart",
    "minimumOperations": 1
  },
  {
    "label": "Compare cases",
    "starterQuestion": "Can the same operation expose two different mistakes?",
    "instruction": "Compare the two allocation cases. Explain why a single recipient and a residual split exercise different risks. Identify what each one leaves untested.",
    "defaultFormat": "Comparison table",
    "minimumOperations": 1
  },
  {
    "label": "Challenge the answer",
    "starterQuestion": "Does a correct total prove the payout was right?",
    "instruction": "Challenge the conclusion. Separate the observable result from possible causes. Identify evidence that could rule out a proposed explanation.",
    "defaultFormat": "Given / When / Then",
    "minimumOperations": 1
  },
  {
    "label": "Design a test",
    "starterQuestion": "Which assertion should we add first?",
    "instruction": "Describe a language-independent test. Include exact inputs and expected observations when supported. Identify any missing policy.",
    "defaultFormat": "Given / When / Then",
    "minimumOperations": 1
  },
  {
    "label": "Negative control",
    "starterQuestion": "Would my test catch a plausible mistake?",
    "instruction": "Propose one small change to an expected result and the assertion that would catch it. Explain what could still pass.",
    "defaultFormat": "Given / When / Then",
    "minimumOperations": 1
  },
  {
    "label": "Find coverage gaps",
    "starterQuestion": "What remains untested?",
    "instruction": "Build a matrix of behaviors and checks. Limit claims to the examples supplied and propose one next experiment.",
    "defaultFormat": "Comparison table",
    "minimumOperations": 1
  },
  {
    "label": "Review authority",
    "starterQuestion": "Who may authorize the next step?",
    "instruction": "Identify decisions belonging to the caller, the specification and the consuming system. A financial calculation does not grant authorization to move money.",
    "defaultFormat": "Review checklist",
    "minimumOperations": 1
  },
  {
    "label": "Decision memo",
    "starterQuestion": "What can we conclude today?",
    "instruction": "Write a short memo covering verified facts, assumptions, open questions and a next check for the team.",
    "defaultFormat": "Decision memo",
    "minimumOperations": 1
  },
  {
    "label": "Compare the order",
    "starterQuestion": "Would changing the order change the result?",
    "instruction": "Consider the operations in the supplied order and then in reverse. Check whether each sequence is meaningful before calculating anything. Flag incompatible inputs and any new policy needed.",
    "defaultFormat": "Comparison table",
    "minimumOperations": 2
  },
  {
    "label": "Review a policy",
    "starterQuestion": "Which decisions still belong to the product team?",
    "instruction": "Identify one policy choice the caller must make. Distinguish it from the documented operation and propose a test for each alternative.",
    "defaultFormat": "Decision memo",
    "minimumOperations": 1
  },
  {
    "label": "Check precision",
    "starterQuestion": "Where could one cent be lost?",
    "instruction": "Identify points where an intermediate value, rate direction, scale or implicit rounding could change an observation. Propose a discriminating control using exact values.",
    "defaultFormat": "Given / When / Then",
    "minimumOperations": 1
  },
  {
    "label": "Build a review checklist",
    "starterQuestion": "What should our team check before using this operation?",
    "instruction": "List checks for product, engineering and testing. Include the intended action, missing information, the contract and the limits of local observations.",
    "defaultFormat": "Review checklist",
    "minimumOperations": 1
  }
]

export const angles = [
  {
    "name": "Counterexample",
    "instruction": "Construct a minimal counterexample."
  },
  {
    "name": "Boundary condition",
    "instruction": "Vary one assumption and predict a boundary result."
  },
  {
    "name": "Missing evidence",
    "instruction": "Identify the most important missing observation."
  },
  {
    "name": "Alternative explanation",
    "instruction": "Compare two explanations and a way to distinguish them."
  },
  {
    "name": "Disconfirming test",
    "instruction": "Propose an input, prediction and observation that would overturn the hypothesis."
  }
]

export const sources = [
  "Index",
  "Operation pair",
  "Request",
  "Case",
  "Both cases",
  "Proposed answer",
  "Operation flow"
]

export const inclusionControls = [
  "Illustrative input and context",
  "Expected amounts or result",
  "Observed proposal",
  "Specification notes",
  "Differences between adjacent operations",
  "Source links",
  "Questions for the caller"
]
