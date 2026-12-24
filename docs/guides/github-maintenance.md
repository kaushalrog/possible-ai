# GitHub maintenance guide

## First publication

The repository is intentionally safe to publish only after GitHub CLI authentication succeeds. Run:

```bash
gh auth login -h github.com
./scripts/github-bootstrap.sh kaushalrog/possible-ai
```

The bootstrap script never overwrites an existing repository. It creates the public repository only when it does not exist, adds the `origin` remote when needed, and creates the agreed labels and milestones idempotently.

## Repository settings to verify

After the first push, enable branch protection on `main` with required CI and CodeQL checks, require pull-request review, and prevent force pushes. Enable Dependabot alerts, security updates, secret scanning, and push protection where the account plan supports them.

Create one GitHub Project with these states:

`Backlog` → `Researching` → `Ready` → `In Development` → `Testing` → `Security Review` → `Documentation` → `Done`

Use the milestones created by the bootstrap script for roadmap tracking. The project board should contain real issues only.

## Release verification

Before a release, confirm repository visibility, source files, CI status, security findings, documentation, licence, Git history, tag, and public release page. Do not publish a release or claim a deployment until those checks have been observed on GitHub.
