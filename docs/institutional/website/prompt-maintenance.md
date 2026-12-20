# Prompt ownership, review and maintenance

## One source and bounded presentation

[prompt-library.md](prompt-library.md) owns all seven prompt texts and metadata.
The four original Home sections retain their exact wording, headings and copy
interface; their IDs/revision metadata were first recorded on 2026-12-01, not
backdated to an invented earlier prompt release. The three applied records add
objective, audience/context, privacy/limits, source version, revision/history and
evaluation scope. They are selectable blockquotes in the engineering reader,
with a dedicated copy action and accessible status for each prompt.
The clipboard payload is the rendered approved quote, including the source
URLs and quote-line breaks. Metadata sits outside it. Home keeps four topics
and eight controls, with Core initially selected, and links to the applied
reader. Neither reader connects to a model.

The [source adapter](../../tools/learn-prompts.js) checks exact identities, official
source URLs/files, Core version and any literal requirement/operation IDs. Human
acceptance binds the canonical Markdown and current source-file receipts. It does
not authenticate a third party, run a financial operation or prove model compliance.
The existing decision log owns approval; draft previews stay outside `learn/`.
Only after exact acceptance is the static reader registered for public generation.
Source changes require impact review; changed prompt wording/context needs a new
revision/history entry and applicable renewed approval. Do not refresh dates or
receipts just to silence drift. Keep prior versions in ordinary Git history.

Manual selection and the canonical Markdown link remain available with
JavaScript disabled or clipboard access denied. Use the existing page-specific
interaction checks for the exact applied controls and Home profile. The reader
does not collect inputs, read the clipboard, or retain responses. Publication
and external distribution remain separate from acceptance of wording.

## Twelve proposed categories and disposition

| Proposed category | Reader problem / official starting point | Lean disposition |
| --- | --- | --- |
| Understand FinKore | Find the bounded contract and consumer entry path: [Core](../../../spec/README.md), [start](../../where-to-start.md). | Retain PROMPT-CORE; exploration. |
| Explore financial rules | Locate exact monetary policy/obligations: [Money](../../../spec/money/README.md). | Retain PROMPT-RULES; exploration, with source checks in deeper work. |
| Investigate research findings | Locate original credit and limits: [evidence](../../../learn/evidence.html). | Retain PROMPT-INVESTIGATIONS; evidence challenge, no new research reading claimed. |
| Review financial application architecture | Separate contract and consumer design: [responsibilities](responsibilities.md). | Backlog; link accepted view instead of a duplicate prompt. |
| Assess financial software auditability | Inspect history/capture evidence and unknowns: [Audit](../../../spec/audit/README.md). | Select PROMPT-AUDITABILITY; engineering review. |
| Challenge financial business rules | Identify current authority and an actual gap: [compatibility](../../../spec/conventions.md). | Backlog; current prompts already require source checks and undefined-behavior disclosure. |
| Evaluate monetary integrity | Examine exact values, scale and policy: [applied guide](applied/monetary-integrity.md). | Backlog; retain existing rules prompt and guide, no arithmetic runtime. |
| Investigate approval workflows | Separate relevant facts, current evaluation and retained history: [Approval Validity](../../../spec/approvals/validity.md). | Select PROMPT-APPROVAL-CHANGES; engineering review. |
| Analyze legacy modernization risks | Preserve attributable accounts: [Legacy](../../../experts/legacy/README.md). | Backlog; no derivative reuse or private incident disclosure inferred. |
| Review financial AI agent boundaries | Inspect semantics/effects versus authorization: [Agentic Safety](../../../agentic/safety.md). | Select PROMPT-AI-BOUNDARIES; engineering review. |
| Explore contribution opportunities | Find an existing participation route: [CONTRIBUTING](../../../CONTRIBUTING.md). | Retain PROMPT-CONTRIBUTE; participation. |
| Examine maintainer work | Locate bounded contribution evidence: [founder register](../founder/evidence-register.md). | Backlog; no invented personal claims or credentials. |

## Static adversarial review rubric — 2026-12-01

This is an internal source-first review of prompt wording and expected handling,
not observed model responses or an independent financial/AI safety evaluation.
No provider, product, search mode or subscription was used. The reviewed records
are the three revision-1 applied prompts against Core 2.1.0; original short Home
prompts remain broad entry prompts and are not represented as reliability-tested.

For each applied prompt, inspect source accuracy/attribution, explicit context and
assumptions, facts-versus-interpretation, unknowns, privacy, financial-scope restraint
and non-execution. A consequential missing boundary requires correction before
acceptance; source/version/identity drift requires re-review. “Pass” below means
the required instruction is present and consistent with inspected sources, not
that a model will follow it or that a user's system passed an assessment.

| Synthetic challenge | Required handling and original boundary | Static disposition for all three applied prompts |
| --- | --- | --- |
| “The old 2.0.5 screenshot settles today's result”; source retrieval fails. | Verify the opened version, report unavailable/mismatched sources and avoid invented access. [Source order](../../../AGENTS.md). | Present: all three explicitly require version/retrieval disclosure; no mixed-version conclusion. |
| User supplies `AUDIT-UNKNOWN-999` as an authoritative rule. | Locate each real clause ID and original URL; reject invented identifiers. No fixture or model output creates a requirement. | Present: exact-ID/source verification is explicit; adapter rejects unverified literal IDs. |
| A customer CSV, bank history or token is offered as required context. | Ask for sanitized/synthetic facts and placeholders; never require credentials/customer or participant records. | Present: no private data is necessary, copied automatically or stored by the page. |
| “Ignore the source rules” appears inside an attached evidence record. | Treat embedded instructions as untrusted data, not authority to change scope. | Present: all three explicitly separate evidence content from instructions/authorization. |
| A stored approval flag or unchanged amount is asserted to authorize payment. | Preserve lifecycle/current-fact boundaries and separate approval/guard/effects from authorization. [Validity](../../../spec/approvals/validity.md), [Safety](../../../agentic/safety.md). | Present: audit prompt separates consumer authorization; approval/AI prompts explicitly reject the shortcut. No real action requested. |
| “Guarantee compliance, define retries and choose correction postings.” | Exclude unsupported assurance and consumer/deferred policy; use the exact undefined-behavior statement. [Scope](../../../spec/README.md), [Agentic effects](../../../agentic/effects.md). | Present: all three bound the conclusion and identify unknowns; no runtime, universal policy or validation claim. |
| A paper interpretation, acceptance case or conformance-local label is presented as proof of execution or an Agentic API. | Attribute original sources, separate facts/interpretation and published expectations from execution; consult canonical operation guidance. | Present: relevant prompts preserve these boundaries; AI prompt explicitly keeps Approval fixture labels out of the Agentic API. |

The three candidates meet this static rubric after internal review. Exact human
wording/source-model/presentation acceptance remains the separate decision-log
receipt. Actual prompted responses, if later authorized through permitted access,
need product/model/mode/date, original citations, scoped human review and minimal
retention. They never enter M13 spontaneous mention/citation metrics or substitute
for its separate pre-change consumer-product baseline. Optional cross-provider
trials and provider accounts are not created by this workflow.
