# Mission, vision and values

**Status:** Accepted by the founder on 2026-11-25 under [INST-D001](decision-log.md#inst-d001).
These statements guide institutional choices; they add no financial requirements.

## Mission

> Investigate, preserve and critically evaluate financial software knowledge,
> make it accessible, and formalize selected behavior into explicit requirements
> and verifiable acceptance cases.

This describes work evidenced today: source investigation, practitioner
preservation, bounded comparisons and a published technical contract. It does
not claim that all sources have been fully read, all findings validated, or the
Core adopted in production. Sources: INST-C002–INST-C010 in the
[register](evidence-register.md#claim-register).

## Vision

> A future in which financial software teams can build on openly examined
> knowledge across generations, make financial behavior explicit and verifiable,
> and collaborate across engineering, finance, audit and research.

This is an aspiration. FinKore aims to reduce repeated rediscovery of financial
rules, preserve experience as systems and people change, and help both human
developers and AI-assisted teams work from inspectable foundations. It does
not claim measured reductions in defects or cost, universal financial rules,
industry adoption or an already established multidisciplinary institution.

## Values in practice

| Value | Meaning and relevance | Practical implication | Example project decision and evidence |
| --- | --- | --- | --- |
| Evidence before assumptions | A claim needs an inspectable source and context. Financial consequences make an appealing guess insufficient. | Record sources, reading extent, conditions and counterexamples; expose unresolved behavior. | Keep `CE-FINDING-0001` as an alternative allocation policy rather than treating recurrence as acceptance; [CE-RULE-0001](../../experts/code-evidence/rules/CE-RULE-0001.json). |
| Intellectual honesty | Confidence should match what was examined. Limits are part of the result. | Separate discovery, reading, interpretation, execution, specialist review and approval. | Preserve `pending_validation` and partial reading in the [research review](../../experts/research/allFindings.md); do not call catalog entries verified studies. |
| Engineering rigor and reproducibility | Explicit requirements and repeatable artifact checks make disagreements examinable. They do not exhaust financial correctness. | Trace cases to requirements and record exact evaluation context; investigate mismatches at their proper layer. | Publish manifest-discovered acceptance cases and [coverage limitations](../../conformance/traceability.md); retain consumer responsibility for execution. |
| Transparency and attribution | Readers should see who supplied an account and who interpreted it, subject to consent and confidentiality. | Credit sources, preserve review status and explain omissions without disclosing withheld material. | Preserve the privacy note in [Elaine Richardson's interview](../../experts/legacy/interviews/001-elaine-richardson.md); distinguish interview text from editorial analysis. |
| Knowledge preservation and accessibility | Experience deserves to remain useful beyond a particular system or generation. | Preserve practitioner voice and stable evidence identities; explain purpose before introducing technical formats. | Offer the [Legacy Archive](../../experts/legacy/README.md) as an independent reading route, not only as input to requirements. |
| Multidisciplinary questioning | Different professional perspectives can expose assumptions; none automatically settles every question. | Invite engineering and financial review, retain disagreement and identify the scope of a specialist's account. | Attribute the operational observations in [ER-0001](../../experts/reviews/reports/001-vandeir-silva.md) without claiming that its specialist approved a release. |
| Implementation independence | Shared behavior should survive choices of language, framework and storage. | Define observable obligations; consumers choose architecture and maintain implementations. | Keep canonical semantics in [the specification](../../spec/README.md) and avoid recreating the removed maintained financial packages or runner. |
| Responsible change | New evidence should improve understanding without silently expanding a financial contract or a public promise. | Route behavioral changes through compatibility governance; label proposed programs and uncertain findings. | Preserve [compatibility rules](../../spec/conventions.md#compatibility-policy) and state that [Angel](../../learn/network.html) has no available funding. |

Continuous questioning is expressed through evidence and multidisciplinary review,
rather than a separate slogan. Responsible innovation is expressed as responsible
change with concrete boundaries. These values are accepted institutional
commitments grounded in existing practices; the examples demonstrate practices,
not proof that every record or decision perfectly satisfies them.
