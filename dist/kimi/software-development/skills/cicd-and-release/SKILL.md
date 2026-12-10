---
name: cicd-and-release
description: Use for CI/CD, Jenkins, releases, rollback or Windows code signing
---

# Continuous Integration / Continuous Delivery (CI/CD) and releasing

> **The one rule:** build once, then carry the **same artifact** to every environment.
> If you rebuild when going to production, what passed testing and what the customer runs are not the same thing.

## Pick the part

| When | Open |
|---|---|
| Build once and promote (2) · environments and gates (5) · secrets in the pipeline (6) | This file |
| Pipeline stages and times (1) · versions and tags (3) · branches (4) · database migration (7) · slow or flaky pipeline and common symptoms (10) | [`references/pipeline-design.md`](references/pipeline-design.md) |
| Release method, canary widening numbers (8) · rollback criteria and rehearsal (9) | [`references/release-and-rollback.md`](references/release-and-rollback.md) |
| Android or Flutter app releases | [`references/android-flutter.md`](references/android-flutter.md) |
| Packing, signing and shipping a Windows desktop app: MSIX, code signing, SmartScreen, auto-update, tray app, winget | [`references/windows-packaging.md`](references/windows-packaging.md) |
| Pipeline files for GitHub Actions, Azure DevOps or GitLab CI | [`references/per-platform.md`](references/per-platform.md) |
| A Jenkinsfile, Jenkins credentials, Helm deploy from Jenkins | [`references/jenkins-pipeline.md`](references/jenkins-pipeline.md) and [`references/jenkinsfile-voice-clinic.md`](references/jenkinsfile-voice-clinic.md) |
| Release day plan, who approves, what to check after deploy | [`references/deployment-plan-template.md`](references/deployment-plan-template.md) |
| Signing a Windows `.exe`, `.msi`, `.msix` or script: self-signed certificate, publisher name, timestamp, moving to a CA | [`references/windows-code-signing.md`](references/windows-code-signing.md) with `scripts/new-code-signing-cert.ps1` and `scripts/sign-windows.ps1` |
| A release that must be provable: cosign / Sigstore signing, SLSA provenance, SBOM in CI, verify step | [`references/signed-releases-and-sbom.md`](references/signed-releases-and-sbom.md) |
| Feature flags: OpenFeature, flag kinds and lifetime, removing old flags | [`references/feature-flags-and-openfeature.md`](references/feature-flags-and-openfeature.md) |

## When to use this skill

- Setting up a pipeline for a new project, or rebuilding an old one that is slow or gives untrustworthy results
- Deciding about branches, versions, environments, or how to release
- Deploys often break, or you cannot roll back
- Someone asks "which version and which commit is production running right now?"
- A Windows app must show the company as its publisher, or users see "Unknown publisher"

## When to use another skill, or use it alongside

| Task | Skill | |
|---|---|---|
| Where secrets are stored and how they rotate | `web-service-essentials` | instead |
| The pipeline runs on Jenkins (Jenkinsfile · credentials · approval input) | `cicd-and-release` | alongside |
| Dockerfile · Helm chart · deploy to Kubernetes | `infra-and-deploy` | alongside |
| Proportion and scope of tests per layer | `test-automation` | alongside |
| Writing a migration | `database-design` | instead |
| Steps when the system is down or a deploy breaks it | `incidents-and-monitoring` (+ `incidents-and-monitoring` after) | instead |
| Writing release notes for users to read | command `/release-notes` | instead |
| Health check the pipeline uses to decide | `web-service-essentials` | alongside |
| Commit messages that can generate release notes automatically | `git-and-review` | alongside |


---

## 2 · Build once, then promote

```
commit → build → artifact v1.4.0+abc1234 ─┬→ staging  (this one)
                                           ├→ uat      (same one)
                                           └→ production (same one)
```

- An artifact is a file that can really be deployed: a container image · a published zip file · a package
- **Environments may differ only in the config applied at run time**, not in a new build
- Keep artifacts for at least 30 days so you can go back, because a rollback means deploying an old artifact, not rebuilding from an old commit

> Wrong: **running `git pull` on the production machine and building there.** Nobody then knows which commit is running,
> and the dependencies pulled at that moment may not be the set that was tested.

---

## 5 · Environments and gates

| Environment | Data | Who deploys | What it must pass |
|---|---|---|---|
| dev | fake | automatic on every commit | build passes |
| staging | production-like (masked) | automatic on merge into `main` | unit + integration |
| uat | production-like | the team clicks | users pass their testing |
| production | real | **a person clicks approve** | everything above |

- Staging must be as close to production as possible: database version, operating system, config values
- **Never copy real data into staging without masking personal data**
- If you have only one environment because of budget, say so plainly in the documents and use feature flags to help

---

## 6 · Secrets in the pipeline

- Store them in the platform's secret store, not in pipeline files
- Grant only the permissions that stage needs. For example, the build stage does not need the production database password.
- A pipeline that runs from an outsider's fork **must not see secrets**
- The tool that detects secrets leaked into git must sit at stage 4, not run once a year

Full detail is in `web-service-essentials`.

---

## Check before done

- **Never** rebuild for production. The artifact that passed staging is the one that ships.
- **Never** copy real customer data into staging without masking personal data (`pdpa-compliance`).
- **Never** let a pipeline that runs from an outsider's fork see secrets, and grant each stage only the permissions it needs.
- **Never** let Groovy or a shell string join a secret into a command (Jenkins). Read secrets from the environment.
- **Production needs a person who clicks approve.** A canary or staged rollout uses numbers agreed before the deploy.
- **Rehearse the rollback.** On Google Play a version cannot be rolled back, so halt the rollout and release a fix with a higher versionCode.
- **Back up the Android upload key** outside CI in at least one place, and keep it out of git.
- **Sign Windows files once in the build stage, with a timestamp,** and keep the `.pfx` and its password out of git and logs.
