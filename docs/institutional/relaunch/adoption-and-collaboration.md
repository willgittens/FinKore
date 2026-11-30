# Bounded adoption and collaboration

**Prepared:** 2026-11-26 (Europe/Berlin), Core 2.0.5; starting repository commit
`43ef95626e5c6124d37a2bb3998487b7ef9af9ec`.
**State:** Starter and collaboration packages prepared. No new consumer,
execution, production use, collaboration agreement or partnership is established.

The existing [technical entry point](../../../docs/where-to-start.md),
[implementation guide](../../../docs/implementation-guide.md),
[conformance consumer guide](../../../conformance/consumer-guide.md) and
[Agentic Contract](../../../agentic/README.md) own technical consumption. This
page selects small first uses and their evidence requirements. It adds no financial
capability, language commitment, runner, binding API or new conformance protocol.

## What an adoption record can establish

These are distinct use classifications, not a funnel in which one implies the
next. Record the consumer's actual task, artifact/version, environment, evidence,
disclosure permission and limitations. Unknown use remains unknown; popularity
does not fill missing evidence.

| Observed use | Evidence needed for this bounded description | Remaining limit |
| --- | --- | --- |
| Reading | Actual authorized report naming the document and reading scope. | Access statistics, if available, do not show understanding or technical use. |
| Publication reference | Locatable external reference to the identified publication and its context. | A citation is not approval, financial validation or an implementation. |
| Requirement as discussion reference | Actual design/review artifact citing the requirement and question. | Discussion is not proof the behavior was implemented. |
| Specification consumption | Consumer-authored design/implementation record showing which requirements were used. | No execution or full conformance follows automatically. |
| Portable case execution | Actual consumer implementation/tool identities, manifest baseline, selected IDs, inputs, normalized observations, comparison and exclusions. | Finite cases support only their declared scope; matched counts are not a universal quality score. |
| Consumer-owned binding | Source or authorized record of operation dispatch/normalization into an implementation. | No repository-maintained adapter API is implied; a binding must not smuggle financial behavior into neutral dispatch. |
| Independent implementation | Locatable implementation and declared specification/version scope, with actual author relationship and execution evidence where claimed. | Independence and whole-contract conformance require separate support. |
| Agentic operation use | Identified `finkore.*` descriptor, consumer tool/transport, implementation and authorization context. | Reading metadata is not invocation or authorization to act. |
| Engineering workflow integration | Consumer-authored case showing where and how the artifact informed a real workflow. | No quantified risk, productivity or financial benefit without measurements. |
| Production use | Authorized consumer statement naming system scope, version, dates and limitations, with appropriate evidence. | Avoid confidential customer details; no certification, regulatory compliance or universal suitability follows. |

No such new external outcomes are created by these M09 starters. Existing source
investigation or a retained historical execution summary must keep its own origin
and cannot be relabeled a new external consumer adoption. Record authorized public
facts through the external-feedback/adoption workflow; keep private consumer
details outside the public repository.

## Shared setup and artifact inspection

For repository maintenance checks, use Node `>=24.11.0 <25`, check `node --version`
and `npm --version`, then follow [supported setup](../../../docs/tools/README.md#supported-node-setup).
From a clean, identified checkout:

```bash
npm ci --no-audit
npm run conformance:check
npm run agentic:check
```

These commands validate published artifacts. They do **not** invoke a financial
implementation. Installing development dependencies does not install a financial
package. [Licensing](../../../LICENSING.md) and applicable source notices govern
reuse; no new legal interpretation or license is supplied here.

The following optional command reads two cases through the sole discovery
manifest. It prints existing JSON; it does not calculate a financial outcome or
execute the case. Run it at the repository root after checking out the selected
baseline:

```bash
node --input-type=module <<'JS'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
const base = resolve('conformance')
const manifest = JSON.parse(readFileSync(resolve(base, 'manifest.json'), 'utf8'))
const suite = manifest.suites.find(s => s.id === 'money')
const ids = new Set(['money.round.half-up.tie-positive-001', 'money.round.half-even.tie-even-down-001'])
const found = []
for (const file of suite.vectorFiles) {
  const data = JSON.parse(readFileSync(resolve(base, file), 'utf8'))
  for (const vector of data.vectors) if (ids.has(vector.id)) found.push({file, vector})
}
if (found.length !== ids.size) throw new Error('Selected cases are missing or duplicated')
console.log(JSON.stringify(found, null, 2))
JS
```

This small read-only example assumes the trusted, validated checkout above;
untrusted manifests need the containment/schema/uniqueness checks in the consumer
guide rather than copying this snippet as a general loader.

## ADOPT-01 — Use a precise rounding requirement in a design discussion

**Consumer / task:** An architect or financial-software team wants to state an
explicit rounding decision without adopting every domain. **Prerequisites:** Read
[CORE-001.2](../../coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding),
[Money representation](../../../spec/money/representation.md),
[Money rounding](../../../spec/money/rounding.md) and applicable
[errors](../../../spec/money/errors.md). Core 2.0.5 is the behavior baseline.

**Existing example:** In `money.round.half-up.tie-positive-001`, input
`10.005 EUR`, target scale `2`, mode `HALF_UP` has published expected value
`10.01 EUR` and unchanged operand `10.005 EUR`. With the same value/scale,
`money.round.half-even.tie-even-down-001` supplies `HALF_EVEN` and expects
`10.00 EUR`, again preserving the operand. These are copied expectations,
not results produced by this package. MONEY-ROUNDING-001 makes scale/mode explicit;
-002/-003/-008 are the requirements referenced by those two vectors.

**Procedure:** Follow the [existing walkthrough](../../../docs/where-to-start.md#walk-through-one-rounding-case),
discover the two cases through the manifest, and record the team's chosen business
boundary/policy separately from the primitive. Use the artifact-inspection command
above if useful. Describe why the selected requirement is relevant, what it leaves
to the application and which questions remain undefined. No code is required for
this design-reference use.

**Verification / limits:** Another engineer should be able to trace each cited
expectation to the declared case and normative clause. Artifact checks do not
execute it. The example does not select tax, invoice, jurisdictional or customary
currency policy, prove an implementation conforms, or establish financial advice.
**Feedback:** Could the team distinguish operation mode, target scale and the
time of precision reduction? Which requirement was unclear or insufficient for
its actual scope? Return through REVPK-03 or REVPK-06 with permission to disclose
the design context.

## ADOPT-02 — Evaluate two published cases

**Consumer / task:** An engineer already has, or independently builds, a Money
implementation and wants a reproducible first evaluation. **Prerequisites:**
ADOPT-01's reading; exact decimal handling; consumer-owned invocation,
normalization, comparison and reporting. Read the
[consumer expected-observation rules](../../../conformance/consumer-guide.md#expected-observation)
and [scoped-claim guidance](../../../conformance/consumer-guide.md#making-a-conformance-claim).
Core 2.0.5 and manifest/vector-file format 0.1 are distinct identities.

**Actual inputs and published expectations:** Use the same two manifest-discovered
IDs and complete case objects in ADOPT-01, not just the resulting amount.
Invocation maps `finkore.money.round` to the consumer's chosen API. Strings such
as `"10.005"` must retain exact decimal semantics. Supply scale and mode explicitly;
do not infer them from EUR. Observe the returned amount/currency and the retained
operand independently of `expected`, then compare the complete required
observation with the case. Preserve required result scale and exact numeric meaning;
approximate floating-point tolerance is not a Money comparison rule.

**Execution instructions:**

1. Record the FinKore commit/release, manifest/schema formats, implementation
   revision, runtime/tool versions and the selected case IDs. Run the artifact
   checks above and load the actual cases through the manifest.
2. In the consumer environment, call the implementation once for each case using
   its input. The command/API is authored and recorded by the consumer; this
   repository supplies no executable financial command, runner or adapter API.
3. Capture success/error and all required post-observations from that execution.
   Compare actual and expected independently; distinguish matched, mismatched,
   unsupported and invalid observations according to the consumer guide.
4. Save reproducible consumer-owned commands, selection rationale, actual results,
   exclusions and the supported requirement/profile scope. Do not fill a missing
   result by copying an expected value.
5. Expand beyond these cases before making a broader claim. The existing
   [rounded-division file](../../../conformance/money/rounded-division.json),
   discovered via the same manifest, includes paired
   `money.divide.negative-down-001` / `money.divide.negative-floor-001`. Those cases
   are a next defect-sensitive scope to inspect, not a claim that they ran here.

**Verification / limits:** An external engineer should be able to reproduce the
reported observations with the identified implementation and consumer tooling.
Two matches alone establish neither full Money conformance nor production
suitability. Missing/ambiguous behavior is reported through the specification-first
workflow; do not alter expected data to improve a result. **Feedback:** REVPK-07
records discoverability, effort, comparison difficulties and concrete mismatches
without requiring proprietary data or claiming certification.

## ADOPT-03 — Map a machine-client descriptor before integration

**Consumer / task:** An AI-assisted engineering team wants explicit operation
semantics for a consumer-owned tool. **Prerequisites:** CoreDoc and specification
reading above, the [Agentic architectural position](../../../agentic/README.md#architectural-position),
[effects](../../../agentic/effects.md), [safety](../../../agentic/safety.md),
[capabilities](../../../agentic/capabilities.md) and
[`finkore.money.round`](../../../agentic/operations.md#finkoremoneyround).

**Existing conceptual input:** The [Agentic example](../../../agentic/examples.md#safe-pure-computation)
uses `10.005 EUR`, scale `2`, `HALF_EVEN`, with `10.00 EUR` and an unchanged source.
The matching published vector is
`money.round.half-even.tie-even-down-001`; it is an expectation, not an invocation.

**Procedure:** Record the canonical ID exactly; identify explicit operands,
preconditions, success, non-mutation, determinism and the normative requirement
links. Map those semantics to a proposed consumer tool without inventing an alias
or changing the consumer's authorization policy. The Agentic descriptor names
`FINKORE_MONEY_INVALID_ROUNDING` but its operation-specific list is not exhaustive;
check general Money validation in the specification. Run `npm run agentic:check`
for repository consistency. Any actual invocation then uses the consumer's own
implementation/transport and ADOPT-02's independent observation process.

**Verification / limits:** A reviewer can inspect the mapping and distinguish
machine-readable semantics from an executable server, framework, transport or
permission to act. Operation metadata cannot grant application authorization,
claim accounting finality or silently add unspecified idempotency. A descriptor
mapping is recorded as design use until actual integration evidence exists.
**Feedback:** Which contract fields were enough to prepare a tool, what remained
consumer-specific and did any ambiguity invite a financial-policy guess?

## Adoption friction and proportionate next work

| Priority / observed boundary | Useful next action | Owner / dependency / evidence of improvement |
| --- | --- | --- |
| P1: No turnkey execution is maintained; first consumers must supply invocation and observations. | Offer ADOPT-02 and request one bounded, reproducible consumer evaluation rather than rebuilding a runner. | Interested external engineer; no commitment or outcome until actual participation. Success is a reproducible consumer report and documented effort, not a download count. |
| P1: A fixture result can be mistaken for financial execution or whole-contract proof. | Keep full-observation/scoped-claim guidance with every starter and inspect the first submitted result. | Maintainer plus consumer; validate exact scope, exclusions and independence before public claims. |
| P2: Current normative clauses, manifest formats and historical implementations have different versions/scopes. | Record the identities in every package and use existing migration/release guidance. | Contributor/consumer; demonstrate that a new reader can identify its chosen baseline. |
| P2: Financial professionals should not have to understand JSON before challenging an assumption. | Begin with REVPK-03's financial question and route technical reproduction separately. | Relevant specialist; actual consent and scoped feedback required. |
| P2: A consumer may need deferred ledger, settlement, tax or policy behavior. | Name the unsupported need and existing scope boundary; do not market it as available. | Maintainer triage; new financial scope requires its own accepted specification-first work. |
| P2: Source/participant reuse has boundaries even when a reader is public. | Link the existing source and applicable notices; obtain permission before derivative reuse. | Maintainer/rights holder; no license or permission conclusion from navigation alone. |

These are bounded opportunities, not approved remote Issues, assigned work or a
new technical roadmap. Existing contributor and compatibility procedures determine
whether a later proposal is ready to implement. Additional languages can be explored
by consumer owners using the published contract; none is promised, selected as a
project implementation, or represented as available here.

## COLLAB-01 — Academic methodology and a missing lifecycle context

**Purpose / real gap:** Invite a researcher to examine how FinKore separates
source observation from inference in [M03 case C](../research-methodology/cases.md#case-c-a-proposed-conflict-not-supported)
and [REV-0011](../../../experts/research/allFindings.md#rev-0011). The current
`not_supported` proposed-conflict assessment leaves source identity/DOI and
lifecycle context unresolved; no new accusation about the underlying study is
needed. Other questions include the selected-reading/independent-equation limits
documented for REV-0001 in [case B](../research-methodology/cases.md#case-b-complementary-perspectives).

**Available assets / formats:** Accepted methodology 0.1.0,
[framework](../research-methodology/framework.md), source records and REVPK-04.
A small methods critique, corrected locator, contrary passage or reproducibility
note is useful; a formal research agreement is not required or implied.
**Questions:** Is the inference boundary defensible? What source context would
change it? How should independence/access limits be stated? **Handling:** Preserve
counterevidence and original assessments in the owning Research workflow; use
separate permissions for research inclusion, naming and quotation. Any invitation
uses existing contribution channels after founder authorization. No academic
affiliation, accreditation, coauthorship agreement or university partnership exists
by preparation of this brief.

## COLLAB-02 — Financial interpretation at an explicit boundary

**Purpose / real gap:** Ask an accountant, auditor or domain specialist to inspect
the bounded precision-reduction explanation in REVPK-03. CORE-001.2 and Money
rounding do not select statutory, invoice or jurisdictional policy. The
[existing expert-review boundary example](../research-methodology/cases.md#case-b-complementary-perspectives)
also shows why identifiable management-approval content cannot establish later
fact-change revalidation without evidence.

**Available assets / format:** Existing CoreDoc/specification, the approved local
PUB-0012 manuscript and M03 review guidance. Request one scenario, missing context,
contrary source or concrete wording correction; code knowledge is optional.
**Handling:** Record actual expertise, jurisdiction/time context, scope,
relationship and disagreement. Specialist opinion is assessed through M03 and the
owning review collection, not automatically accepted as a Core rule. Participant
permission, editorial acceptance and normative acceptance remain distinct.
Use separately authorized existing channels and the shared consent choices.
No payment, commercial terms, ongoing role, certification or project endorsement
is promised. The historical specialist report is not repurposed into new approved
material by this invitation.

## COLLAB-03 — Open-source consumer evaluation and fair comparison

**Purpose / real gap:** Invite an open-source maintainer or implementation
contributor to evaluate ADOPT-02 or challenge the fairness of REVPK-02's pinned
allocation comparison. FinKore publishes the contract, acceptance data and Agentic
semantics; there is no maintained reference implementation or runner to adopt.
The concrete opportunity is an independently owned implementation slice or a
reproducible, precisely scoped consumer report.

**Available assets / format:** Core 2.0.5, manifest/vector format 0.1,
[consumer guide](../../../conformance/consumer-guide.md), the two exact rounding
cases, and the existing pinned Code observation. Start with a small requirement
scope, success/failure observations and a documented integration boundary rather
than a complete new language implementation. Contributions can also be source
corrections, case applicability explanations or a bounded documentation improvement.

**Handling:** Apply [CONTRIBUTING](../../../CONTRIBUTING.md), licensing/notices,
specification-first acceptance and compatibility classification. Record a mismatch
as implementation defect, profile difference, invalid observation, fixture issue,
specification ambiguity or financial-premise question only after investigation.
Preserve alternative upstream policy and attribution. The consumer owns its code,
dispatch and reporting; FinKore's maintainer retains final repository integration
authority. No unsolicited remote Issue, account, cross-project commitment or
partnership is created. An exploratory exchange or contributed correction can be
described only at its documented scope, not as institutional recognition.
