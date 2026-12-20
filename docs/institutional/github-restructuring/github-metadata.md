# GitHub metadata change manifest

**Prepared and approved:** 2026-11-25 (Europe/Berlin);
[maintainer acceptance](../decision-log.md#consolidated-maintainer-acceptance).
The exact description, topic set and retained homepage below are approved. Remote
configuration is unchanged: this session has no GitHub connector, CLI, API environment
credential or Git credential helper. Execution awaits authenticated access, not
additional approval. Future social artwork and access-setting changes require their
own concrete review; no such change was prepared or executed here.

## Observation scope

The public [repository page](https://github.com/willgittens/FinKore) was retrieved
through a cached web view on 2026-11-25. It identifies `willgittens/FinKore`, the
description, eight topics and the `finkore.dev` homepage. The public API could not
be retrieved through that tool; authenticated Settings and the configured custom
social image were not inspected. Values below are observed public presentation,
not a complete live configuration export.

The [Discussions view](https://github.com/willgittens/FinKore/discussions) showed
Announcements, General, Ideas, Polls, Q&A and Show and tell, with loading errors.
Existing Ideas invitations support research/Legacy participation; no new category
is proposed. The [Issue index](https://github.com/willgittens/FinKore/issues) was
available with partial page content; no complete body/comment/label audit is claimed.
The [Releases view](https://github.com/willgittens/FinKore/releases) was an older
cached shell, so current release identity comes from local specification status,
tags and release notes, not an inferred GitHub latest-release value.

## Exact observed and recommended values

### Description

**Observed:** The About field opens with “Financial CRUD isn't ordinary CRUD.”
The rest describes a language-neutral financial specification, portable acceptance
testing and reuse across languages, mentioning Money, Audit and Approvals, community
participation and free availability. This is a summary, not an exact configuration
export; inspect the full current value through the linked repository or read-only
command below before changing it.

**Recommended:**

> FinKore investigates and preserves financial software knowledge and develops explicit, verifiable foundations.

This is the accepted [M01 one-line description](../messaging.md#one-line-description),
at 110 characters. It includes inquiry and preservation, fits the conservative
160-character editorial budget and avoids an unsupported service/assurance claim.
Metadata execution is approved; authenticated access and post-execution verification remain required.

### Topics

**Observed:** `audit`, `auditing`, `banking`, `finances`, `fintech-compliance`,
`fintech-tools`, `ruleset`, `workflows`.

**Recommended exact set, 12 topics:**

```text
financial-software
fintech
software-architecture
research
specifications
conformance-testing
domain-modeling
legacy-systems
mainframe
audit
banking
agentic-engineering
```

These describe existing collections and Core artifacts. `audit` and `banking`
retain relevant subject context; the set broadens discovery beyond tools/workflows
and removes a compliance implication. It does not claim regulator approval,
industry adoption, a maintained SDK or a staffed research institute. M01 identity,
M02 source routes and the actual Agentic/Legacy artifacts support relevance.

All proposed names use lowercase letters/hyphens and stay below 50 characters;
12 is below GitHub's 20-topic limit. These limits were checked against
[GitHub's topic documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics).
The set is an editorial recommendation, not an assertion of search-ranking benefit.

### Homepage

**Observed public link:** `finkore.dev`. **Recommended normalized value:**
`https://finkore.dev`. Keep the existing official destination. The
[website](https://finkore.dev/) was accessible through the web view and identified
FinKore; it retains the older Core-focused introduction. No website change,
redirect, domain configuration or deployment was performed.

### Social preview

**Configured custom image:** Unverified; not exposed by the inspected page text.
No upload, replacement or removal is authorized or performed. Existing light/dark
FinKore logos were inspected and reused in README; original pixels/colors remain.

For a future approved preview, use the existing identity and accepted primary
tagline, keep the words legible at small sizes, and avoid badges suggesting
assurance or institutional accreditation. Test cropping and light/dark backgrounds;
do not use the founder portrait as a substitute for initiative identity. GitHub
recommends at least 640×320 pixels (1280×640 for best display), PNG/JPG/GIF under
1 MB; see [official preview guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview).
This is a future asset requirement, not a redesigned logo or completed preview.

### Participation permissions

The public [Pull Requests view](https://github.com/willgittens/FinKore/pulls)
displayed collaborator-only creation on 2026-12-20. The public API reported
Issues, Discussions and forking enabled. [CONTRIBUTING](../../../CONTRIBUTING.md)
uses Issues and Discussions for external contributions and leaves upstream
integration with the Lead Maintainer.

The public `main` rules showed protections against deletion and force pushes
and a Pull Request rule with discussion resolution. The public response did
not list the documented `Verify repository` required check. The maintainer
owns verification of authenticated external access, fork workflow settings
and effective protections. Settings changes require separate authorization.

## Founder execution instructions

These commands are approved for execution, **not run in M04**. Re-read
current metadata first; cached observations may have changed. Use an
authenticated GitHub CLI with repository-setting permissions. The description and
homepage flags are documented in [the CLI manual](https://cli.github.com/manual/gh_repo_edit).

Inspect current state without exposing tokens:

```bash
gh api repos/willgittens/FinKore --jq '{description, homepage, topics, has_issues, has_discussions}'
```

Using the recorded authorization, apply the accepted description and retained homepage:

```bash
gh repo edit willgittens/FinKore --description 'FinKore investigates and preserves financial software knowledge and develops explicit, verifiable foundations.' --homepage 'https://finkore.dev'
```

Using the approved exact topic set, replace topics deliberately:

```bash
gh api --method PUT repos/willgittens/FinKore/topics --input - <<'JSON'
{
  "names": [
    "financial-software", "fintech", "software-architecture", "research",
    "specifications", "conformance-testing", "domain-modeling", "legacy-systems",
    "mainframe", "audit", "banking", "agentic-engineering"
  ]
}
JSON
```

Repeat the read command and inspect the repository About panel. Record actual
execution date, authorized scope and resulting values in the milestone decision
entry only when executed. Settings → Social preview is a separate manual review/
upload after asset approval. Changing description/topics does not publish an article,
launch a community program, change release status or authorize website updates.
