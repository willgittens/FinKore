# Readiness, deployment and recovery

<a id="hosting-architecture-actually-present"></a>

Use the [Learn deployment procedure](../../../.github/DEPLOYMENT.md) for workflow
configuration, checks, triggers and diagnostics. The founder accepted the
[conditional relaunch procedure](../decision-log.md#m09-acceptance) on 2026-11-26.
A deployment still requires authorization for the actual candidate, account and
destination. The [website transfer decision](../decision-log.md#website-transfer-risk-acceptance)
records the accepted risks of plain FTP and non-atomic, non-deleting uploads.

<a id="executable-preparation-sequence"></a>

## Before deployment

1. Review the intended commit and generated `learn/` tree. Use the
   [website maintenance guide](../website/maintenance.md) for local verification,
   the [editorial guide](../editorial/maintenance.md) for approval and permission
   checks, and the [release gate](../../tools/README.md#stable-publication-gate)
   for the proposed and final trees. Keep permission-held manuscripts and
   relaunch drafts outside the generated site.
2. Confirm whether merging the reviewed commit would trigger deployment. Check
   that the production Environment restricts deployment to `main`, the transfer
   account is limited to the intended destination, and the workflow's selected
   protocol matches the approved account. Keep credentials and backup details
   in authorized systems.
3. Identify the last known working deployment and verify an available recovery
   source, such as a provider snapshot with a documented restore method or a
   confirmed deployed Learn tree with a remote cleanup plan. An arbitrary older
   commit cannot establish the previous production state. Include recovery
   authority in the deployment scope.
4. Use the documented connection diagnostic if authorized. It checks login,
   directory access and listing. Record the approved workflow run and event
   commit when executing an upload.

## After deployment

Verify public HTTP responses, content and navigation. Check the home page,
original interview paths and anchors, changed articles, founder cases,
Core/specification, search, data exports, sitemap and RSS. Include representative
desktop, mobile and keyboard checks. Record actual deployment and availability.
Use the [editorial publication workflow](../editorial/maintenance.md#record-an-article-publication-event)
for any new publication date.

Verify live links before using the [communication package](communication-package.md).
Obtain authorization for the concrete channel and any outreach, including
applicable participant permissions. Use the [operating model](operating-model.md)
to choose a bounded activity after publication.

## Recovery procedure and limits

Pause announcements and invitations if transfer fails or public pages are
materially broken. Identify the affected paths and workflow phase without
exposing credentials. Use the documented same-commit retry if suitable. For a
main-branch revert, retain deployment guards and pass the current checks before
an authorized restore. When prior files cannot restore the complete site, use
the verified provider restore or approved cleanup. Uploading prior files leaves
newly introduced remote paths in place.

After recovery, recheck the affected routes, assets, source readers, metrics and
feed. Record the actual result and any residual paths before resuming
communications.
