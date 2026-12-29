// SPDX-License-Identifier: MPL-2.0
// External editorial readings. These records are separate from the public catalog.
export const papers = {
  "cont": {
    "id": "cont",
    "by": "Cont & Heidari",
    "author": "Rama Cont and Massoud Heidari",
    "year": "2026",
    "kind": "Preprint · v3",
    "title": "Optimal rounding under integer constraints",
    "topic": "Allocation",
    "ref": "arXiv 1501.00014v3 · First posted 2014, revised 2026",
    "loc": "Abstract · single sum constraint",
    "src": "https://arxiv.org/abs/1501.00014v3",
    "icon": "hands",
    "head": "Keep one total exact.",
    "q": "Who gets the last cent?",
    "what": "When the shares add up to a whole number, rounding up the largest fractional parts can preserve that total and minimize the rounding error they study.",
    "how": "The authors consider one fixed sum. They reduce the choice to which shares to round up, then compare the error across feasible allocations.",
    "limit": "When three shares are identical, the marketplace still needs a rule to choose among them.",
    "test": "Split 1,000 cents three ways. Check the sum and record how ties are resolved.",
    "claim": "The paper proves that the first seller should always get the extra cent.",
    "answer": "Beyond scope",
    "why": "Equal shares have equal fractional parts. A rule for resolving the tie needs a separate justification."
  },
  "friedrich": {
    "id": "friedrich",
    "by": "Friedrich et al.",
    "author": "Tobias Friedrich, Benjamin Doerr, Christian Klein and Ralf Osbild",
    "year": "2007",
    "kind": "Journal article",
    "title": "Unbiased Matrix Rounding",
    "topic": "Tables",
    "ref": "Electronic Notes in Discrete Mathematics 28, 41–46 · doi 10.1016/j.endm.2007.01.007",
    "loc": "Abstract, p. 41 · matrix rounding",
    "src": "https://hpi.de/friedrich/docs/publications/2007/ENDM_b.pdf",
    "icon": "ledger",
    "head": "Check rows and columns.",
    "q": "What if each seller has three orders?",
    "what": "The authors give ways to round a table while keeping the error in each row total, column total and grand total below one unit.",
    "how": "They study a matrix of real numbers. One method coordinates random choices so that each cell retains its original value on average.",
    "limit": "An average across repeated trials gives no guarantee that a particular seller receives the same amount every time.",
    "test": "Arrange sellers in rows and orders in columns. Compare row totals, column totals and the grand total before and after rounding.",
    "claim": "The methods described can keep each row and column total within one unit of the original.",
    "answer": "Supported",
    "why": "The abstract states this bound for the rows, columns and grand total. Exact equality is a stronger requirement."
  },
  "goldberg": {
    "id": "goldberg",
    "identifier": "10.1145/103162.103163",
    "by": "Goldberg",
    "author": "David Goldberg",
    "year": "1991",
    "kind": "Survey article",
    "title": "What Every Computer Scientist Should Know About Floating-Point Arithmetic",
    "topic": "Representation",
    "ref": "ACM Computing Surveys 23(1) · Edited reprint hosted by Oracle",
    "loc": "Rounding Error · Floating-point Formats",
    "src": "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html",
    "icon": "coin",
    "head": "Look below the display.",
    "q": "Can a computer store 0.1 exactly?",
    "what": "The decimal fraction 0.1 has a repeating binary expansion. A finite binary floating-point representation therefore stores an approximation.",
    "how": "Goldberg walks through number systems and uses worked examples to show which digits fit within a fixed precision.",
    "limit": "The example does not establish that a payment was misposted. That requires the stored values and the posting rule.",
    "test": "Add 0.1 ten times using binary floating point. Compare the raw result, the two-decimal display and an integer-cent control.",
    "claim": "A finite binary floating-point number can represent one tenth exactly.",
    "answer": "Contradicted",
    "why": "One tenth repeats in base two. A short decimal display can conceal the difference."
  },
  "higham": {
    "id": "higham",
    "by": "Higham",
    "author": "Nicholas J. Higham",
    "year": "1993",
    "kind": "Journal article",
    "title": "The Accuracy of Floating Point Summation",
    "topic": "Summation",
    "ref": "SIAM Journal on Scientific Computing 14(4), 783–799 · doi 10.1137/0914050",
    "loc": "Abstract and introduction, p. 783",
    "src": "https://nhigham.com/wp-content/uploads/2023/10/high93s.pdf",
    "icon": "sum",
    "head": "Change how you add.",
    "q": "Does the order of addition matter?",
    "what": "Across the methods studied, the most accurate way to sum floating-point numbers depends on the inputs.",
    "how": "Higham compares five summation methods and their variations using error analysis and numerical experiments.",
    "limit": "The study leaves the business decision about when to round a fee to the people designing the contract.",
    "test": "Try two orders of addition on the same inputs. Compare each result with an exact decimal reference.",
    "claim": "One summation method was the most accurate for every input in the study.",
    "answer": "Contradicted",
    "why": "The paper reports that no method wins uniformly. A test needs to specify the inputs and the method."
  },
  "ogita": {
    "id": "ogita",
    "by": "Ogita et al.",
    "author": "Takeshi Ogita, Siegfried M. Rump and Shin’ichi Oishi",
    "year": "2005",
    "kind": "Journal article",
    "title": "Accurate Sum and Dot Product",
    "topic": "Accuracy",
    "ref": "SIAM Journal on Scientific Computing 26(6), 1955–1988 · doi 10.1137/030601818",
    "loc": "Abstract and introduction, p. 1955",
    "src": "https://ogilab.w.waseda.jp/ogita/math/doc/2005_OgRuOi.pdf",
    "icon": "book",
    "head": "Recover lost precision.",
    "q": "Could a more accurate sum fix this?",
    "what": "The authors present algorithms whose error estimates can match those of summing at higher precision and then rounding back.",
    "how": "The paper combines an analysis of floating-point errors with measurements of how long its algorithms take.",
    "limit": "A more accurate sum still starts with the values supplied. It cannot reconstruct a fee that was already rounded to zero.",
    "test": "Sum the original fees, then sum the same fees after rounding each one to a cent. Which information is already gone?",
    "claim": "A more accurate summation algorithm can recover every fee discarded before addition.",
    "answer": "Beyond scope",
    "why": "The paper studies the numbers supplied to the algorithm. It gives no guarantee about earlier billing decisions."
  },
  "croci": {
    "id": "croci",
    "identifier": "PMID 35291325",
    "by": "Croci et al.",
    "author": "Matteo Croci, Massimiliano Fasi, Nicholas J. Higham, Theo Mary and Mantas Mikaitis",
    "year": "2022",
    "kind": "Survey article",
    "title": "Stochastic rounding: implementation, error analysis and applications",
    "topic": "Randomness",
    "ref": "Royal Society Open Science 9, 211631 · doi 10.1098/rsos.211631",
    "loc": "Abstract · definition of stochastic rounding",
    "src": "https://pubmed.ncbi.nlm.nih.gov/35291325/",
    "icon": "draw",
    "head": "Round by chance.",
    "q": "Does an average protect one payout?",
    "what": "The review describes how a value between two representable numbers can round to either one, with probabilities set by distance.",
    "how": "The authors survey the mathematics, implementations and applications of stochastic rounding, including probabilistic error analysis.",
    "limit": "A probability for a single rounding decision does not guarantee that the total on one invoice will balance.",
    "test": "List the possible totals for two fractional amounts under independent rounding. Compare each outcome with the target sum.",
    "claim": "In the rule described in the abstract, a closer neighbor is more likely to be chosen.",
    "answer": "Supported",
    "why": "The probability depends on the distance to the two neighbors. Being closer increases the probability of being chosen."
  }
}

export const presets = [["cont", "friedrich"], ["goldberg", "higham"], ["higham", "ogita"], ["friedrich", "croci"], ["higham", "croci"]]

export const bridges = {
  "friedrich-goldberg": "A table can have rounding errors even when its entries are stored exactly. Where did the difference first appear?",
  "friedrich-higham": "One study tracks errors across rows and columns. The other studies how values are added. Which error should a test measure?",
  "friedrich-ogita": "Would a better sum repair rows that were rounded independently?",
  "croci-friedrich": "Does rounding cells at random keep every row and column within its target?",
  "goldberg-higham": "The first approximation can happen before the first addition. What changes as the values accumulate?",
  "goldberg-ogita": "Can an accurate sum undo an approximation that happened when a number was stored?",
  "croci-goldberg": "What changes if the nearest binary value is chosen by chance?",
  "higham-ogita": "Which input would reveal a difference between two ways of summing?",
  "croci-higham": "Higham contributed to both papers. How does a probabilistic result change what a test can promise?",
  "croci-ogita": "How would you compare an error bound with a probability of error?",
  "cont-friedrich": "A payout has one total. A ledger can have hundreds of subtotals. Which ones have to balance?",
  "cont-goldberg": "An exact total and an exactly stored fraction are two separate requirements. Which one is at risk here?",
  "cont-higham": "Choosing who gets a cent and choosing how to add numbers solve different problems. Which decision changed the result?",
  "cont-ogita": "Can a more accurate sum fix a tie between three equal shares?",
  "cont-croci": "Can an expected amount substitute for a payout that must balance every time?"
}

export const path = ["goldberg", "higham", "cont", "friedrich", "ogita", "croci"]

export const answers = ["Supported", "Beyond scope", "Contradicted"]

export const policies = ["Round each half up", "Fix the total", "Balance both", "Swap recipients"]

export const tables = [[[1, 1], [1, 1]], [[1, 1], [0, 0]], [[1, 0], [0, 1]], [[0, 1], [1, 0]]]

export const methods = [
  [
    "Explain a paper",
    "What does the central result mean in plain language?",
    "Explain the inputs, the result and an important boundary of each paper. Use an original small example."
  ],
  [
    "Compare findings",
    "Are these papers answering the same question?",
    "Map each input, quantity of interest, conclusion and limitation. Identify agreements only where the assumptions overlap."
  ],
  [
    "Compare methods",
    "How do the authors reach their conclusions?",
    "Separate proof, worked examples and numerical experiments. Explain what each method can support."
  ],
  [
    "Find the limits",
    "Which assumptions might fail in our payment system?",
    "Identify an assumption, a potential failure of transfer and the evidence needed to investigate it."
  ],
  [
    "Challenge a claim",
    "What is the strongest claim these sources can support?",
    "Evaluate the claim against the supplied notes. Distinguish support, contradiction and missing evidence. Give a counterexample or a decisive check."
  ],
  [
    "Design tests",
    "How could we test this in a financial application?",
    "Propose Given / When / Then tests with exact inputs and expected results. Identify any missing policy before proposing an expected payout."
  ],
  [
    "Trace the example",
    "Where does the difference first appear?",
    "Reproduce the example step by step. Separate decimal rounding policy from numerical representation and summation error. Specify units."
  ],
  [
    "Plan a reading list",
    "What should I read first, and why?",
    "Order the selected sources by prerequisite. Give one question per source and indicate a gap that needs further reading."
  ],
  [
    "Evidence matrix",
    "Where do the results overlap and where do they stop?",
    "Build a cross-paper table. For each publication give its question, unit of analysis, method, result, assumption, limitation and one verification step. Cite a source for each row."
  ],
  [
    "Check independence",
    "Are these independent lines of evidence?",
    "Check shared authors, preprint versions, reviews and possible reuse of results. Separate known overlaps from relationships that require inspecting the originals."
  ],
  [
    "Reconcile differences",
    "Do these conclusions really conflict?",
    "Put the claims in comparable terms. Match definitions and assumptions first. Give a scenario that distinguishes genuine disagreement from different scopes."
  ],
  [
    "Draft a policy",
    "How could this research inform a payout agreement?",
    "Draft two alternative plain-language rules. Identify rounding point, tie rule and total to protect. Separate business choices from the scientific results and include an acceptance example for each."
  ]
]

export const languages = ["English", "Português (Brasil)", "Deutsch", "Español", "Français"]

export const outputs = ["Default", "Evidence table", "Given / When / Then", "Brief memo", "Reading plan", "Mermaid flowchart", "Review checklist"]

export const readers = ["General reader", "Developer", "Researcher", "Auditor", "Product owner"]

export const depths = ["Concise", "Step by step", "Detailed with edge cases"]

export const challenges = ["Check the claim", "Change an assumption", "Find a counterexample", "Review the method", "Check independence", "Identify missing evidence"]

export const contexts = ["No case", "Current comparison", "Three sellers", "Billing experiment", "Two-day ledger", "Current claim"]

export const routes = ["Balancing totals", "Binary precision", "Better sums", "Random choices", "Shared author"]

export const claims = ["01   Store a value", "02   Add the lines", "03   Split the payout", "04   Check the ledger", "05   Improve the sum", "06   Round at random"]

export const art = {
  "sellersscene": {
    "src": "img/conformance/sellers.webp",
    "title": "Three sellers, one payout",
    "caption": "The marketplace has €10. Each of three sellers has an equal claim. The contract still needs a rule for the tie.",
    "small": true,
    "alt": "Three sellers sit at a market stall with three stacks of coins."
  },
  "hands": {
    "src": "img/architecture/sellers.webp",
    "title": "Keep one total exact.",
    "caption": "Split 1,000 cents three ways. Check the sum and record how ties are resolved.",
    "small": true,
    "alt": "Hands distribute coins among three stacks."
  },
  "ledger": {
    "src": "img/article-index/ledger.webp",
    "title": "Check rows and columns.",
    "caption": "Arrange sellers in rows and orders in columns. Compare row totals, column totals and the grand total before and after rounding.",
    "small": true,
    "alt": "A pen marks a row of a ledger beside a calculator."
  },
  "coin": {
    "src": "img/specifications/coin.webp",
    "title": "Look below the display.",
    "caption": "Add 0.1 ten times using binary floating point. Compare the raw result, the two-decimal display and an integer-cent control.",
    "small": true,
    "alt": "A magnifying glass enlarges a coin on a sheet of figures."
  },
  "sum": {
    "src": "img/agentic/calculator.webp",
    "title": "Change how you add.",
    "caption": "Try two orders of addition on the same inputs. Compare each result with an exact decimal reference.",
    "small": true,
    "alt": "An adding machine stands beside two stacks of coins."
  },
  "receiptscene": {
    "src": "img/conformance/receipt.webp",
    "title": "A fee below one cent",
    "caption": "The invoice can change when a system rounds each line before adding. This is a question about the billing rule.",
    "small": true,
    "alt": "A woman reads a long receipt."
  },
  "investigationscene": {
    "src": "img/conformance/investigation.webp",
    "title": "Reading the claim",
    "caption": "Which words belong to the paper? Which part is our interpretation? Keep the source open as you decide.",
    "small": true,
    "alt": "Two readers check a claim against an open book."
  },
  "pair": {
    "src": "img/search/compare.webp",
    "title": "Read across papers",
    "caption": "A shared word such as rounding can refer to very different operations. Start with the inputs and the quantity each paper measures.",
    "small": false,
    "alt": "Two readers compare entries in a ledger with a magnifying glass."
  },
  "journal": {
    "src": "img/home/research.webp",
    "title": "A note for your AI",
    "caption": "Send the paper titles, scope and your question together. Mark anything you have inferred from the examples.",
    "small": false,
    "alt": "An open journal, a pen and a magnifying glass lie on top of loose papers."
  },
  "desk": {
    "src": "img/architecture/research.webp",
    "title": "The reading desk",
    "caption": "Use the source locator in each entry to check the claim against the publication.",
    "small": true,
    "alt": "A desk holds a small file cabinet, a book and a lamp."
  },
  "machine": {
    "src": "img/coredoc/precision.webp",
    "title": "Many small additions",
    "caption": "Compare the raw binary floating-point result with what a statement shows after formatting.",
    "small": true,
    "alt": "A single coin stands beside an adding machine."
  },
  "read": {
    "src": "img/academic-research.jpg",
    "title": "The study in context",
    "caption": "A mathematical result can narrow the choices. An application still needs an explicit agreement on who gets paid.",
    "small": false,
    "alt": "A magnifying glass enlarges a bar chart in a book."
  },
  "book": {
    "src": "img/coredoc/book.webp",
    "title": "Recover lost precision.",
    "caption": "Sum the original fees, then sum the same fees after rounding each one to a cent. Which information is already gone?",
    "small": true,
    "alt": "A blue bookmark divides two pages under a magnifying glass."
  },
  "draw": {
    "src": "img/architecture/opening.webp",
    "title": "Round by chance.",
    "caption": "List the possible totals for two fractional amounts under independent rounding. Compare each outcome with the target sum.",
    "small": true,
    "alt": "A reader studies a branching decision diagram."
  },
  "type": {
    "src": "img/about/typewriter.webp",
    "title": "A rule worth writing down",
    "caption": "An agreement can specify when to round, which total is binding and how to settle a tie.",
    "small": true,
    "alt": "A sheet of paper in a typewriter shows two lines of text."
  },
  "archive": {
    "src": "img/search/archive.webp",
    "title": "One source, several readings",
    "caption": "Use the publication record to separate a result, its limits and a possible application.",
    "small": false,
    "alt": "A magnifying glass rests against an open drawer of files."
  },
  "receipt": {
    "src": "img/agentic/receipt.webp",
    "title": "Check each step",
    "caption": "Exact fees in thousandths of a euro.",
    "small": true,
    "alt": "A hand holds an itemized receipt beside a pen and a coin."
  }
}
