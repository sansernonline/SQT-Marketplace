# After the audit

Moved from section 8 of SKILL.md: open when the audit is finished and you decide what happens to each result.

## 8 · After the audit

- **A confirmed item that touches personal data** (`pdpa.personal_data` is true) and shows signs it may already have been exploited → open `pdpa-compliance` section 8 at once. Count 72 hours from when you learned of it, not from when the report is finished. If there are no signs, state in the report that past logs should be checked.
- **Every confirmed item** → playbook `bug-fix` (find the root cause · write a test that fails before the fix, with a name starting with the OWASP code such as `A01_other_user_order_returns_404` · search for other places written the same way). Critical and high must not be delivered until fixed, or until the customer accepts the risk in writing in the `decision-desk/decision-log`.
- **Before merging a patch for a confirmed critical or high item**, send a fresh `reviewer` that gets only the diff and the finding (not the explanation of how the vulnerability works) to answer 4 questions: (1) does the patch touch only the path of this finding (2) does it fix the root cause or mask the symptom, such as an empty `try/except`, a removed check, or a lowered log level (3) does it add new attack surface (4) can you think of any input that still reaches the original state without hitting the patch. Any question that fails goes back for a fix first.
- **needs_validation** → send `NEEDS-VALIDATION.md` to someone who can reach the deployment. They check by `check_plan` and come back to close it in the next round.
- **Next round** → read the whole previous `findings.json` and `ledger.json` before planning. A confirmed item whose code has not changed carries over with the same fingerprint but must be re-verified. If the code changed, recheck that unit. If it was fixed, have the verifier rerun the test that failed before the fix, and write `ปิดแล้ว` (closed) only when it passes. `blocked` units and `needs_validation` items are this round's work. One round can never cover everything, so the report must not say it is complete.
- **Delivering to a standard** (PDPA · GDPR · PCI-DSS · SOC 2 · HIPAA) → state in the report which finding hits which requirement, and the evidence already collected. Attach a 30/60/90-day fix plan, ordered by the level of the confirmed items.
- Summarize status with `superuser/status-report` of the `ตรวจ` type. If delivering under an OWASP contract, attach rows A01–A10 from this report to the OWASP report from `security-gate`.

