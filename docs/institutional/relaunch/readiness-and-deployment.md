# Readiness, deployment and recovery

**Candidate:** branch `feature/finkore-reposition`, starting commit
`43ef95626e5c6124d37a2bb3998487b7ef9af9ec` plus the reviewed M09 working-tree diff.
This describes a local candidate, not an immutable final commit or deployed state.
M09 and the delivered conditional deployment/recovery procedure were
[accepted on 2026-11-26](../decision-log.md#m09-acceptance). Actual execution
conditions below remain unverified; accepted copy/procedures need no repeat review.
Core stays 2.0.5. Intended output is the complete checked `learn/` tree: 98 HTML
routes with shared local assets, source readers, metrics, public publication/search
manifests, sitemap, robots and feed. No relaunch draft or engagement records belong
in that output. The actual final commit must be recorded after review/commit.

## Gate assessment

Read the [M09 report](milestone-09-report.md) for executed command results and
laboratory/browser limits. These gates are separate findings, not a quality score.

| Gate | Classification and supporting evidence | Limitation / action before claiming more |
| --- | --- | --- |
| A — Institutional consistency | **Pass with documented limitations.** Accepted M01 identity and roles traced through local README/portal; M05/M06/M08 stale status wording corrected. [Completion audit](milestone-completion-audit.md), existing claims reassessment. | Public remote metadata still has an older Core-focused presentation in the available cached view. M04 exact metadata execution is already accepted; access and post-change verification remain needed, not repeat copy approval. |
| B — Content integrity | **Pass with documented limitations.** M08 registry binds six article approvals; two permission-held routes excluded. Original attribution/source limitations preserved; editorial source check validates current inputs. | Research assessment/financial validation is not promoted. No specialist-derived launch excerpt/profile or held derivative included. M09 delivered communication was accepted on 2026-11-26; actual distribution remains separate. |
| C — Website readiness | **Pass with documented limitations** for the checked local candidate: generated output, registered old routes/fragments, metadata/search/feed, responsive/browser sample and bounded accessibility/security checks in report. | No formal accessibility certification, field performance or deployed-site equivalence. Check actual HTTP/rendering after authorized upload. |
| D — Technical integrity | **Pass** for artifact integrity: `npm run verify`, source preservation/history comparison and `release:check`; no CoreDoc/specification/conformance/Agentic change. | No financial implementation executed, exhaustive financial proof or new Core release. Optional M02 frozen-baseline guard is separately explained; it is not waived or called a pass. |
| E — Founder/governance | **Pass with documented limitations.** M06 accepted copy/portfolio and current CONTRIBUTING/CODEOWNERS retained. Source/collective credit remains distinct. | New M09 personal announcements were accepted on 2026-11-26. Remote permissions/Rulesets/private-reporting activation not authenticated here. |
| F — Editorial readiness | **Pass with documented limitations.** Fourteen public-artifact records (eight existing plus six approved articles), two held drafts, correction/approval/source gates and dated-only RSS remain consistent. | No M08 actual publication date/deployment is invented; held manuscripts await rights and subsequent approval. M09 announcements are not silently registered as approved articles. |
| G — Deployment readiness | **Awaiting authorization for an identified execution**, with the conditional procedure accepted and operational checks still required: main-only Learn workflow, production Environment, staging exclusions and non-deleting transfer inspected; procedure and recovery below prepared. | Final reviewed commit on main, real account/destination access, acceptable protocol, known recoverable state/backup and explicit scoped deploy authorization not established here. **Do not execute an upload yet.** |
| H — External engagement | **Pass with documented limitations** for infrastructure: eight scoped packages, source-grounded starters, existing intake/template, consent-aware records/checker, outreach drafts and operating model. | No new M09 review requested/received, adoption established or actual external validation completed. Actual participation and contact authorization remain necessary. |

**Acceptance:** M09, the delivered communication and conditional procedures were
accepted on 2026-11-26. Local relaunch preparation is approved. Execution still
depends on Gate G, concrete action scope and applicable participant permissions.
External recognition/adoption are future evidence, not outcomes established by acceptance.

## Hosting architecture actually present

The authoritative procedure remains [.github/DEPLOYMENT.md](../../../.github/DEPLOYMENT.md)
and its [workflow](../../../.github/workflows/deploy-learn.yml). This document selects
launch-specific checks; it does not change hosting, credentials or remote access.

- Validation and deployment both require `willgittens/FinKore` and `main`; the two
  jobs use the same event SHA. The validation job has no production secrets.
- A push/merge to main changing Learn can trigger an upload after validation.
  **Authorizing a merge that triggers this workflow is consequential:** verify its
  deployment implications before execution. A local commit or copy review is not that authorization.
- Manual dispatch defaults `diagnose_only` to true. A diagnostic performs login,
  directory access and listing, not write testing; it still accesses production
  credentials and must be separately authorized. No workflow was dispatched here.
- The current workflow selects plain FTP, not FTPS/SFTP. Its credentials, listings
  and data are unencrypted. That existing documented limitation is material to
  execution approval. Do not silently switch protocols or assume port changes
  enable encryption; any approved change needs the existing protocol/trust checks.
- Only tracked regular files beneath Learn are staged; symlinks and credential/
  development patterns are rejected/excluded. No outside directory is uploaded.
- Upload overwrites selected paths without deleting remote files. It is not
  transactional; interruptions can leave mixed versions. Removed remote files
  persist. A rollback upload cannot remove newly introduced paths automatically.
- Production Environment settings, actual secret availability, directory mapping,
  host health, write access and backup are **unverified**, not absent or valid by assumption.

No Sites hosting registration or migration is needed for this repository-based
static site. Keep the established asset cache version for a content-only build.

## Executable preparation sequence

Before a maintainer runs external steps, resolve REL-D003/004/005 in the decision
log with exact commit/scope/channel. No credentials should be copied into this repo,
commands, feedback records, public logs or review packages.

1. Review the complete candidate diff and intended file list, including new files;
   verify all current approval/source receipts. Preserve the held PUB-0011/0013
   routes and all relaunch/founder/outreach drafts outside Learn. Do not stage unrelated user work.
2. Run the supported local toolchain and canonical commands:

   ```bash
   npm ci --no-audit
   npm run engagement:check
   npm run metrics:build
   npm run editorial:scan
   npm run website:build
   npm run metrics:test
   npm run metrics:check
   npm run editorial:check
   npm run website:content:check
   npm run verify
   npm run learn:evidence:check
   npm run release:check
   npm run dependencies:audit
   ```

   Record advisory date/scope separately. Regeneration does not grant permission.
   The publication gate is exercised without tagging or promoting the financial contract.
3. With founder review completed, prepare an explicitly reviewed commit containing all
   approved source and generated outputs. Record its exact SHA. Before any
   authorized push/merge, confirm whether it will trigger deployment. Repeat
   non-writing gates on the actual final tree; no working plan may become a gate input.
4. Through authorized account access, verify the existing production Environment
   is main-only, secrets are confined there, the protocol/destination matches the
   actual account and the deploy account is appropriately restricted. Do not print
   secret values. Confirm previous deployment SHA and restore material; do not
   infer them from local Git HEAD or a cached page.
5. If explicitly authorized, use Actions → Deploy FinKore Learn → main →
   `diagnose_only=true`. Inspect the fixed phase/code summary, not credential-bearing
   raw logs. A pass establishes listing access only. Resolve any error before upload.
6. After exact upload authorization and recovery readiness, choose the approved
   main commit/run. Manual upload requires `diagnose_only=false`. Follow the actual
   workflow; do not invent a branch-deploy flag or run a production transfer locally.
   Record workflow run, event SHA, Environment and final result.
7. Verify public HTTP availability/content, then significant routes: home, original
   interview URLs and anchors, each chosen article, methodology, transparency,
   founder/cases, governance, Network, Core/specification, search, metrics JSON,
   publication manifest, sitemap, robots and RSS GUID. Check canonical/social links,
   local asset versions and desktop/mobile keyboard behavior. No mixed/old content
   may be labeled a verified relaunch.
8. Record the actual deployment and availability result. Any new actual publication
   event/date follows the existing editorial event/history workflow and any required
   regenerated feed update; never use M08 approval dates as invented publication dates.
9. Only after live links match the approved candidate, seek/use action-specific
   authority for the chosen approved announcement/outreach. Verify platform/channel
   requirements at the time of use. Start with one relevant audience, not all channels.

## Recovery procedure and limits

No provider backup, last-known-working deployment SHA or restoration drill was
verified during M09. Recovery is a **pre-deployment requirement**, not a claimed
existing capability. The maintainer owns this check with the actual hosting provider.

Before deployment, identify the exact prior known-working site version and an
accessible recovery source: a provider snapshot with a documented restore method,
or a verified previously deployed Learn tree plus the necessary remote cleanup
plan. An arbitrary older Git commit is insufficient proof that it was live/working.
Keep private backup/account details in the authorized hosting system. Obtain any
needed restoration/cleanup authority in the launch decision. Do not create a backup
claim merely by writing this procedure.

If an upload fails or consequential HTTP/content defects appear, pause announcements
and invitations. Identify the workflow SHA/phase and affected scope without exposing
secrets. The non-atomic transfer may be partially applied. Decide whether a corrected
same-candidate re-upload is safe or a provider restore is necessary. A main-branch
revert commit must preserve the deployment guard and pass current gates before an
authorized restore upload; old commits cannot be dispatched from arbitrary branches
through this main-only workflow. Follow compatibility/source checks if a historic
source tree cannot satisfy current publication gates; do not weaken them to force a rollback.

Use the host's verified recovery process when full prior-state restoration is
needed. Re-uploading prior files does not remove newly added pages; separately
reviewed explicit cleanup or provider restoration must handle that difference.
After restoration, verify old routes, assets, source readers, metrics/feed and
HTTP availability again. Record the real outcome and residual accessible paths;
only then resume specifically authorized communication. No automatic remote delete,
transactional swap, custom redirect or server capability is assumed.

## Launch state and recommended order

The current sequence is **prepared → founder copy/scope review → operational
confirmation and authorization → verified deployment → verified public links →
channel authorization → announcement → optional scoped invitation → real response
→ evaluation/correction**. Each state needs its own actual receipt.

Recommend founder and institutional announcements only after availability, then
one flagship article appropriate to that audience, then a specific technical,
Legacy, financial or research invitation when capacity exists. Approval to deploy
is not approval to update GitHub metadata, merge a branch, publish a release,
post socially or contact participants. M04 exact metadata copy/execution is
already accepted within its recorded scope; authentication and actual result
verification are outstanding. No launch date, external automation or future
response is promised. See the event-based [operating model](operating-model.md).
