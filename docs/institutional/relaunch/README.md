# Relaunch preparation and external evaluation

**M09 status:** Accepted by the founder on 2026-11-26, including delivered
communication assets, conditional procedures and priorities. See the
[acceptance and scope](../decision-log.md#m09-acceptance) and
[checks and limitations](milestone-09-report.md).
**Baseline:** clean `feature/finkore-reposition`,
`43ef95626e5c6124d37a2bb3998487b7ef9af9ec`, 2026-11-26 (Europe/Berlin), Core 2.0.5.
No deploy, push, merge, announcement, outreach or new external review is recorded.

M01–M09 have actual [maintainer acceptance](../decision-log.md), separately from
source validation and public delivery. This package consolidates their use; it does
not redefine positioning, methodology, financial behavior or metric semantics.
Existing practitioners' interviews and specialist participation remain attributed
in their owning collections. New M09 external feedback is not yet recorded.

## Use the operational artifact for the task

| Need | Owner |
| --- | --- |
| Verify previous milestone delivery/dependencies | [Completion audit](milestone-completion-audit.md), with implementation evidence, history and internal challenge assessment. |
| Check significant public claims | Existing [institutional evidence register](../evidence-register.md#m09-bounded-reassessment); founder claims stay in the [founder register](../founder/evidence-register.md). |
| Choose an audience, reading path or launch text | [Communication package](communication-package.md): curated flagships, manifesto, channel drafts, reference kit and visual asset. Delivered copy accepted on 2026-11-26; no publication event. |
| Ask a bounded review question | [Eight review packages](review-packages.md), with proportional protocols and separate consent choices. |
| Handle an actual response or document external use | [Feedback and recognition](feedback-and-recognition.md), [public-safe records](engagement.json) and [schema](engagement.schema.json). Empty records mean no M09 events recorded; broader activity is unmeasured. |
| Help a first technical consumer or collaborator | [Adoption and collaboration](adoption-and-collaboration.md): three real starters, evidence levels, friction and three collaboration briefs. |
| Decide or execute a separately authorized launch | [Readiness and deployment](readiness-and-deployment.md): gate evidence, candidate, authorization, actual hosting constraints, rollback and launch sequence. |
| Continue after repositioning | [Operating model](operating-model.md): event-driven maintenance, evaluation windows, priorities and recognition roadmap. |
| Select a modest distribution/review packet | [FK22-M12 strategy](operating-model.md#conditional-distribution-and-review-strategy-fk22-m12): channel/resource priorities, three optional T0-relative slots and shared five-hour capacity. Preparation grants no posting, contact or payment authority. |
| Inspect task coverage and observed results | [Execution checklist](https://github.com/willgittens/FinKore/blob/5842e9c6cb850be912353d553e5e1a227acfffb3/docs/institutional/relaunch/execution-checklist.md) and [M09 report](milestone-09-report.md). These are explicitly requested task records, not publication prerequisites or financial sources. |

Public participation guidance is selected explicitly from [participation](participation.md)
into the existing Network page. No relaunch draft, contact database, outreach log,
private review or empty program page is generated into Learn. A file committed to
this repository is public even when excluded from the website. Private originals
must remain in an existing authorized private channel, not an ignored repo file.

## Local maintenance

```bash
npm ci --no-audit
npm run engagement:check
npm run metrics:build
npm run editorial:scan
npm run website:build
npm run verify
npm run metrics:check
npm run editorial:check
npm run website:content:check
npm run learn:evidence:check
npm run release:check
```

Use the supported Node toolchain. `engagement:check` reads only the explicit
public-safe operational registers; it never contacts anyone, grants consent,
accepts requirements or derives a public authority score. It runs in the separate
metadata job. Core artifact verification remains independent of external activity.
Source collections retain their own validators and review dates. No private
contact information or credentials are needed for this workflow.
