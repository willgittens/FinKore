# FinKore Legacy Archive

**Real stories from the people who built and maintained financial software.**

Before APIs, cloud platforms, and AI, engineers were already processing payments, reconciling accounts, recovering failed jobs, and keeping critical financial systems running. Much of what they learned never made it into a manual. It lives in the memories of the people who were there.

The **FinKore Legacy Archive** is a public collection of interviews with those professionals. It preserves their experiences in their own words, including the unexpected incidents, difficult decisions, hidden rules, and lessons that shaped financial software engineering.

This is not a museum of old programming languages. It is a record of knowledge that still matters.

## Why this archive exists

The archive belongs to [FinKore Experts](../README.md), which investigates and
preserves financial software knowledge. The [Core](../../spec/README.md) formalizes
selected behavior through CoreDoc, specifications and portable acceptance cases;
consumers own implementations and execution.

But specifications should not be invented in isolation. Real operational experience can reveal overlooked edge cases, assumptions, and failure scenarios worth investigating.

The archive has **two equally important purposes**:

1. **Preserve professional history.** Recognize the people behind financial systems and make their experiences available to future generations.
2. **Inform better engineering.** Identify questions and lessons that may inspire further research and discussion within FinKore.

An interview is **not** a FinKore specification, a conformance requirement, or proof that a particular technical approach is correct. Any proposed rule must go through the project's usual review and specification process.

## Interviews

Interviews are kept as individual Markdown files in `interviews/`.

| Interview | Engineer | Topics |
| --- | --- | --- |
| [#001 — Elaine Richardson](./interviews/001-elaine-richardson.md) | Elaine Richardson | Mainframes, COBOL, migrations, error handling, batch processing |
| [#002 — Otilia Borges](./interviews/002-otilia-borges.md) | Otilia Borges | COBOL, mainframes, Collor Plan, business rules, legacy modernization, generative AI |

*Only interviews approved for publication are listed here.*

Start with Elaine's account of unexpected numeric-field loss or Otilia's discussion
of preserving business behavior during modernization. These are attributed
recollections and perspectives, not independently verified incident reports or
industry-wide conclusions. Approval concerns the published interview version;
future reuse and analyst interpretations have their own review boundaries.

The [methodology demonstration](../../docs/institutional/research-methodology/cases.md#case-e-valuable-non-normative-knowledge)
shows why historical knowledge can be valuable without becoming a Core requirement.
For source-context and extraction guidance, see the
[Legacy methodology profile](../../docs/institutional/research-methodology/source-and-collection-methods.md#legacy-archive-profile),
whose common additions are accepted for prospective adoption.

## The five questions

The interviews follow a short, conversational format. Participants can skip any question or expand on the stories that matter most to them.

1. **Tell us a little about yourself.** How did your career as a developer start, and how did you end up working with banking or financial systems?
2. **What are you proud of?** Is there a system, project, or technical challenge you particularly remember?
3. **What surprised you?** Do you remember an unusual rule, piece of code, or situation that taught you something important?
4. **What changed?** Have you been involved in replacing or modernizing a legacy financial system? What was hardest to preserve?
5. **What should we never forget?** What lesson would you leave to the next generation of financial software engineers?

These are conversation starters, not a test. We value lived experience over polished or exhaustive answers.

## Editorial principles

**Authenticity.** We aim to preserve each interviewee's voice, including their opinions, humor, and personal perspective. We do not silently rewrite answers to fit a FinKore narrative. Any editorial introductions, summaries, or interpretations are clearly distinguished from the interviewee's words.

**Consent and review.** Interviewees review the proposed publication and approve it before it is added to the repository or shared through FinKore channels. Names, professional profiles, and other identifying details are published only with permission.

**Confidentiality first.** No participant is expected to disclose proprietary code, customer information, internal incidents, or other sensitive material. When a story raises confidentiality concerns, we omit the relevant passage rather than risk identifying people or organizations through partial redaction. Any omission is explained in an editorial note without revealing the omitted details.

**Respectful preservation.** We do not turn personal experiences into technical claims without additional examination. If an interview inspires an issue, discussion, or proposed specification, we keep that interpretation separate and link back only to material approved for publication.

**Corrections and requests.** Interviewees can contact the maintainers to request a correction, additional anonymization, or removal. Because Git preserves history, we will review sensitive-content requests carefully and explain what can be changed in the repository and its history. Publication elsewhere may require separate follow-up.

## Share your story

Have you worked on banking, payments, accounting, insurance, financial operations, or related systems? Whether your experience involves COBOL, mainframes, RPG, Assembler, modern platforms, or something else entirely, your perspective may help preserve knowledge that would otherwise be lost.

You do not need to answer every question, and you do not need to share confidential information.

Start with the [Legacy Interview discussion](https://github.com/willgittens/FinKore/discussions/42), or reach out to the project maintainer to arrange an interview privately.

## Reading and sharing

Approved interviews are available here in the repository and may also be featured on [finkore.dev](https://finkore.dev/). You are welcome to share public interview links and credit the people whose experiences made them possible.

**The systems may change. The lessons should not disappear.**
