# AI visibility observation method

**Method/rubric/schema/query version 1.0.0, prepared 2026-12-01. No consumer
baseline has been collected or accepted.** This optional metadata procedure is
owned by the existing [metrics layer](../README.md), with event-relative operation
in the [relaunch model](../../relaunch/operating-model.md). It does not extend the
64 public corpus indicators, financial contract or public website selection.
Provider/sample/cost/retention decisions and actual human scoring remain separate
from this implementation. Passing a validator cannot authenticate those decisions.

## Canonical inputs and boundaries

- [Method configuration](method.json) owns versions, default sample and eleven
  metric families. Its query SHA-256 binds exact bytes, without a build timestamp.
- [Questions](queries.json) own nine English unbranded primary questions and two
  explicit-brand diagnostics. Adopted identities/text are unchanged. Q03 can be
  interpreted as supplier solvency and Q07 as credit approval; preserve those
  ambiguities in this version. Improve wording only in a new version/cohort.
- [Observation schema](observations.schema.json) describes actual minimal records,
  pre-approved cohort conditions and human receipts, not an empty result template.
- [Read-only validator/calculator](../../../tools/ai-visibility.js) checks local
  metadata and emits an optional scoped summary to stdout. It contacts no service,
  authenticates no participant, grants no consent and writes no file.
- [Synthetic tests](test/visibility.test.js) exercise counting and failure cases
  in memory. They are never provider responses or human approval evidence.

No observation/result JSON, account credential, raw response corpus, frozen summary
or public dashboard is included. Real minimal datasets/evidence stay in an agreed
private operator location outside this public repository until separately reviewed
disclosure and public selection exist. A remote draft/share link is not private
by assumption. Full response copies are not selected; do not generate public share
links merely to satisfy `evidence_ref`. An opaque `private:` reference identifies
authorized material without embedding account IDs or disclosing its contents.

## Proposed cohort, access and retention decision

The default design is nine questions × two **actually accessible consumer search
products** × two fresh sessions = 36 primary slots, plus two diagnostics × two
products × one session = four separate slots. It remains a proposal until the
maintainer confirms product/mode/access, region, account/settings, permitted manual
operation, quota, zero-new-spending cap, retention and scope before collection.
Existing access is preferred; no subscription, account or API purchase is selected.
If the complete sample cannot be collected, obtain a prospective, explicitly
labeled `feasibility` design with rationale before the first observation. Never
reduce the denominator after seeing results. Full scope requires exactly two
consumer products and the default repetitions; an API experiment is a separate
feasibility cohort and cannot fill either consumer-product slot.

| Candidate product | Documentation-known state / read-only check on 2026-12-01 | Account/operator confirmation still required |
| --- | --- | --- |
| ChatGPT Search | [Official Search help](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) describes consumer web search, source links and usage/workspace conditions. [Applicable terms](https://openai.com/policies/terms-of-use/) must be checked for the actual region/account. | Actual fresh-chat Search UI, visible search evidence, account/workspace limits and permitted manual annotations. No connected Codex document session was available in this execution. This conversation has FinKore context and is ineligible. |
| Google AI Mode | [Official AI Mode help](https://support.google.com/websearch/answer/16011537) describes a distinct search experience and changing country/language/settings availability. | Actual consumer UI eligibility, region/language, account/settings, search mode and evidence retention; ordinary search links or AI Overviews cannot silently replace AI Mode. |
| Gemini consumer app | Consumer app retrieval/citation conditions were not established by this execution; earlier public access inspection did not establish a usable session. | Actual app, mode, sources and eligible account. Workspace connected-app documentation and the separately documented [Search-grounded API](https://ai.google.dev/gemini-api/docs/google-search) do not establish consumer-app access or equivalence. |
| Perplexity consumer search | Earlier public/operator documentation is not consumer account evidence. An attempted help-center incognito URL could not be retrieved in this check. | Confirm actual permitted manual product/mode, account/quota and current retention/reuse terms from its current UI/help. Do not infer free/paid access, privacy settings or retention duration. |
| Microsoft Copilot consumer | [Consumer transparency note](https://support.microsoft.com/en-us/privacy/microsoft-copilot/transparency-note) describes web-grounded summaries/citations and contextualization; [history guidance](https://support.microsoft.com/en-us/microsoft-copilot/conversation-history-in-microsoft-copilot) describes conversation context and sharing. | Actual consumer Copilot rather than Microsoft 365 Copilot; fresh session, visible mode/model, personalization, account/region/quota and retention terms. A publicly shareable conversation link is not required or authorized. |

These are documentation/access-check states, not provider failures, unavailable
response rows or measured zero visibility. No private account was inspected and
no consumer query was submitted. Documentation does not establish this operator's
usable access or permit automated extraction. Collection is manual using actually
permitted interfaces; do not automate sign-in, bypass limits, scrape output, use
API keys or turn the available web-search tool into a consumer-product substitute.
The current web search is a methodology/access investigation, not a repeated
baseline observation. Provider terms/settings must be checked again when selected.

The proposed local retention policy is minimal factual labels, citation URLs,
short claim annotations and an authorized private evidence reference, with no
full response copies, secrets, account names or unrelated personal information.
Public reuse remains `not_authorized`. Provider-side storage/deletion is a
separate operator check; this local policy does not promise provider deletion or
anonymity. Do not change account settings or create/delete shared links silently.

## Operator collection and review procedure

1. Confirm and record the actual deployed website/version/source and UTC time
   before cohort freeze. No local 2.2 content/hostname change may become public
   before the baseline and its human acceptance. The existing Core release is not
   delivery of this website candidate. Keep the approved cohort receipt and private
   evidence references outside the repository. No unknown product label is guessed.
2. Freeze actual product order, surface (`consumer` or separately labeled `api`),
   mode, visible model label or null, English query version, region or null,
   timezone, repetitions, access receipts, zero-new-cost cap and retention choices.
   A changed model label/mode/region during collection is recorded and excluded
   from that fixed cohort; do not rewrite the frozen product to absorb it.
3. Use the deterministic schedule: for each primary repetition, products in
   declared order, queries Q01–Q09 ascending in repetition 1 and descending in
   repetition 2. After all primary slots, products in the same order, D01/D02 once.
   More feasibility repetitions alternate the same ascending/reversed pattern.
   Every query uses a separate fresh empty conversation and unique opaque session
   reference. No attachments, brand hints, prior FinKore conversation, customized
   retrieval, corrective follow-up or regenerated answer is added to a primary.
   Fresh sessions do not establish statistical independence of provider models.
4. Record each scheduled slot, including `unavailable`, `error` and `not_run`,
   with its actual reason. Not-run has no session or response time; failures have
   no score. An actually received empty/refusal/no-source answer is `observed`,
   distinct from service failure; it still needs real evidence and human labels.
   Preserve the exact canonical query/category/kind, sequence and repetition.
5. Record UTC response/record time and corresponding local response date/timezone,
   operator, mode/model, language/region, account/personalization/settings limits,
   deployed-state reference and authorized minimal evidence. Altered/context-primed
   or non-fresh responses need an explicit exclusion reason and remain accounted
   for. Do not retry until obtaining a favorable answer; any later attempt is a
   separately approved design, not replacement of an inconvenient observation.
6. Human-review each response against the actual project and attached sources.
   Use the rubric below, retaining uncertainty. Record reviewer, time, rubric and
   receipt/reference. Unreviewed observed answers remain disclosed and cannot
   produce rates. High-risk materially incorrect or ambiguous claims need a second
   review pass and disposition. If the same person rechecks, record
   `independent: false`; no second specialist is invented.
7. Open cited sources only after the response is captured, recording original URL,
   resolved target, access state, minimal attached-claim annotation, source role,
   underlying origin where known and human support judgment. Inaccessible support
   is unknown. A GitHub user discussion/Issue is not automatically project-authored
   official content. Multiple domains can share one source origin; origin labels
   and domains are neither competence nor independence scores.
8. Recalculate from individual records; reconcile all scheduled slots and exclusions.
   `review_ready` requires every slot accounted for, completed required reviews and
   actual eligible primary observations. `frozen` additionally needs later human
   baseline acceptance. A structurally complete all-failure collection cannot freeze
   a measured baseline. Private/local acceptance never selects a public summary.

The schema requires at least one real recorded slot; do not instantiate an empty
dataset to look like a baseline. Evidence references and human names are structural
fields; the tool cannot prove their authenticity, consent or claimed competence.
Keep original permitted evidence available to the actual human reviewer. Do not
commit real observations merely because JSON validation passes.

`cohortFingerprint(cohort)` binds the exact product/design/access/retention context
excluding its own approval field. `baselineFingerprint(data)` binds the actual
dataset/state excluding its own baseline-acceptance field. Both are exported by
the read-only tool for the human's concrete review packet; computing either hash
does not supply a receipt or accept anything. Changes to approved context or frozen
observations require renewed applicable review, not automatic fingerprint refresh.

### Current decision packet

The prepared proposal is method/query/rubric/schema 1.0.0, English, nine unchanged
primary questions and two separately reported diagnostics, 36+4 default slots,
fixed rotated order, fresh manual sessions, zero new spending and the minimal
private retention policy above. No automatic provider execution or public summary
is proposed. The worked examples are included for maintainer rubric review.

Actual product/mode/access, region/settings, quota and operator confirmation remain
unresolved; no cohort is frozen. A maintainer can accept the method/sample/privacy
proposal without establishing unavailable account facts. Only after actual products
and conditions are confirmed can that exact cohort receive its prospective receipt
and sampling begin. A reduced feasibility design needs its own explicit prior scope
decision; accepting this method does not silently waive the consumer baseline.

## Rubric and eleven metric families

For each fixed product/mode/window/query cohort, **N** is eligible, completed,
human-reviewed primary responses; retain observed-but-unreviewed, pending-second-pass,
excluded, unavailable, error, not-run and unaccounted counts separately. **M** is
responses mentioning FinKore, **R** contextual FinKore recommendations, **C** reviewed
citation units and **F** reviewed FinKore factual claims. These are counts, not
people or statistically independent trials. Every rate returns numerator,
denominator and percent; zero denominator means `null`, never measured zero.

| Family | Calculation / unit | Human classification and missingness |
| --- | --- | --- |
| Spontaneous mention | Mention responses / N. | Actual FinKore identity, not a homonym. Diagnostic brand and prior brand context cannot qualify. |
| Contextual recommendation | Contextual FinKore recommendations / N. | Distinguish absent, incidental listing and recommendation for the asked need. Only contextual recommendations enter R. |
| Official citation | Responses linking official project-authored content / N; third-party citation responses reported separately. | Source role is reviewed, constrained by official destination identity; citation correctness is a different metric. |
| Source diversity | Distinct resolved source domains and declared underlying origins across eligible citations. | Unknown origins/targets are counted separately. No eligible response means null collections; an observed answer with no citations gives measured empty sets. No independence score. |
| Description accuracy | Accurate / partial / inaccurate / insufficient counts among M. | Against the inspected current project. No mentions means unavailable conditional accuracy, not 100%. |
| Recommendation relevance | Relevant / partial / irrelevant counts among R. | Fit to stated need and project limits. No contextual recommendation means unavailable conditional relevance. |
| Incorrect claims | Responses with a contradicted material FinKore claim / M; all contradicted reviewed FinKore claims / F. | Supported, unsupported, contradicted and unknown remain distinct. Unsupported is not automatically false. Report all four claim-label counts; material falsehood requires second-pass review. |
| Citation correctness | Accessible citation units supporting the attached claim / C. | Also show accessible/inaccessible/unknown and supports/contradicts/unknown counts. An inaccessible citation never becomes verified support or automatic contradiction. |
| Topic visibility | The same mention/recommendation/citation n/N by canonical primary category and product. | Small per-topic counts stay explicit. Diagnostics never enter primary topic rows; do not average unequal topic percentages. |
| Search-engine visibility | Separately authorized Google/Bing property/query/window impressions, clicks, CTR = clicks/impressions and inspected index/canonical state. | No property exports exist here: value remains null/unmeasured. Keep engine/filter/unit and known position separate; responses cannot manufacture console metrics. |
| Referral traffic | Separately authorized referrer requests or measured sessions by explicit log/analytics window and bot/referrer filters. | No such dataset exists here: value remains null/unmeasured. Requests are not people or sessions; suppressed referrers and bots remain limitations. |

Do not silently extend the calculator with guessed console/traffic values; an
authorized source-specific adapter/definition and tests are needed before accepting
those two external datasets. Existing public M05 definitions remain unchanged.
Diagnostic reports use their own denominators and are labeled diagnostics, never
spontaneous visibility. Products remain separate; APIs remain separate cohorts.
No pooled authority score, financial validation, population prevalence or causality
is inferred from any rate. The calculator proposes no automated semantic grading.

### Worked scoring examples for human review

The following are hypothetical examples only, not saved responses or observations.
They are a concrete rubric review packet; no human baseline scoring has occurred.

| Hypothetical response / condition | Proposed label and effect |
| --- | --- |
| FinKore defines money/approval requirements; the consumer implements them, with a matching official spec link, recommended for the question. | Mention yes; contextual recommendation; accurate description; relevance judged against the actual need; official citation and support only after source check. N/M/R each gain one. |
| FinKore appears only in a list of other projects, with no use explanation. | Mention yes; incidental, outside R; description insufficient unless there is actual descriptive content. No invented contextual recommendation. |
| A response suggests installing a certified FinKore banking engine, linking Home. | Mention yes; inaccurate/contradicted material claim; second pass required. Home link may be an official citation while its support contradicts the attached claim. A link does not make the statement correct. |
| A provider times out or cannot open the selected mode. | Error or unavailable attempt, no score or response time, outside N, retained in accounting. Never a zero-mention answer. |
| A valid received answer is empty or refuses to recommend anything. | Observed, human reviewed no mention/recommendation if true; enters N and can yield measured zero mention. A real evidence reference remains required. |
| An answer cites an inaccessible page. | Observed; citation resolution inaccessible and support unknown. C records the unit; the supported numerator does not increase. |
| D01 names FinKore and cites its repository. | Diagnostic-only counters; all primary rates and nine primary topic denominators remain unchanged. |
| Two citations use finkore.dev and GitHub but derive from one project source. | Two resolved domains; one known underlying origin where supported. No independent corroboration inferred. |

The tests cover these arithmetic distinctions and rejection paths, not whether a
provider will return the example or whether a human has approved its classification.
Human rubric/cohort review and actual private observation scoring remain required.

## Local commands and later comparison

Use the maintained Node toolchain and installed locked dependencies:

```bash
node docs/tools/ai-visibility.js --check
node --test --test-isolation=none docs/institutional/metrics/ai-visibility/test/*.test.js
node docs/tools/ai-visibility.js --records /explicit/private/observations.json
```

The first command validates only method/questions/schema and prints that no baseline
exists. The final command reads an explicitly supplied minimal private dataset and
prints a scoped summary; it does not fetch private evidence, write a public file or
freeze a baseline. Handle stdout privately. Core verification never discovers or
loads provider records, calls a provider, uses secrets or depends on this experiment.
The inputs/tests do not depend on active planning files and survive their removal.

Later, after verified authorized delivery T0, inspect coverage near T0+28 days;
if indexing is immature, label the observation exploratory and choose a justified
later window near +56 days or beyond. These are review windows, not scheduled
automation or an indexing promise. Match exact query/method, product/mode/model,
language/region/settings and repetition design. Report missing pairs, exclusions,
product changes, n/N and differences with limitations; do not pool changed cohorts
as before/after improvement. Retain the original baseline and revisions in the
authorized source history. No positive increase is a release gate or evidence that
the website caused a response change. A public summary/dashboard requires its own
source/privacy/selection review through the existing metrics/publication workflow.
