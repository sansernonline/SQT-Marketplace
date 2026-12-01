# Scanner results and related skills

Moved from SKILL.md: the table of other skills to use alongside this one, and section 3 (scanner results come in as candidates).

## Use another skill instead, or alongside

| Situation | Use | How it relates to this skill |
|---|---|---|
| Before merge · ship · adding a dependency | [`security-gate`](../../security-gate/SKILL.md) | The gate's gitleaks · semgrep · trivy scan results come in as candidates in step 3 |
| Terraform · compose · Kubernetes · Helm is present, or an infra review is requested | [`infra-checklist`](infra-checklist.md) | The hunting list for the infrastructure family (ports · IAM · buckets · encryption · images) serves as work units in step 2 |
| The contract names OWASP Top 10 | [`security-gate` OWASP section](../../security-gate/references/owasp-top10.md) | Every finding has an `owasp` field, so the report can summarize rows A01–A10 right away |
| Designing a new feature with no code yet | [`security-audit`](../SKILL.md) | If a threat model already exists, the recon step starts from its DFD and non-capabilities |
| A finding touches personal data | [`pdpa-compliance`](../../pdpa-compliance/SKILL.md) | For a confirmed item that may already have leaked, open section 8 (the first 72 hours) |
| Running the target code to prove something | [`infra-and-deploy`](../../infra-and-deploy/SKILL.md) | `-Isolated -Locked` lab only |

## 3 · Scanner results come in as candidates, not findings

- Results from gitleaks · semgrep · trivy · `npm audit` via `security-gate` are leads. Every one must pass step 5 like a candidate from an agent.
- If a real secret has leaked, do not wait for step 5. Stop and tell the user at once, following `security-gate` step 4, and then record it as a finding.
- A dependency with a CVE can be confirmed only if the code calls the vulnerable part with input the user controls. If only the version matches and no path calls it → `rejected` with the reason (you may still recommend the update under hardening).
- Tools that could not run are written in the report under the "ไม่ได้รัน" heading, following the `security-gate` rule.

