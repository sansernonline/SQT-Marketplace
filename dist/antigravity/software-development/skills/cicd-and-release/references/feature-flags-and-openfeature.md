# Feature flags: OpenFeature and flag debt

Use when: adding a feature flag, choosing a flag tool, or cleaning up flags nobody dares remove. Release method and canary numbers: `release-and-rollback.md`. Trunk-based branches that hide work behind a flag: `pipeline-design.md`.

Source, checked 2026-12-10: [OpenFeature intro](https://openfeature.dev/docs/reference/intro) (CNCF incubating project per the page footer). Code shapes for a specific language SDK were not opened; read that SDK's page before copying.

## 1 · Four kinds of flag, four lifetimes

| Kind | Purpose | Lifetime | Owner |
|---|---|---|---|
| Release | Merge unfinished code, turn on when ready | Days to a few weeks; remove right after 100% rollout | The developer |
| Experiment | A/B test | Until the result is decided | Product |
| Ops (kill switch) | Turn a heavy or risky part off in an incident | Long; keep on purpose, list it in the runbook | On-call team |
| Permission | Plan or customer tier | Long; this is really an entitlement, store it as data | Product |

Name the kind in the flag key (`release_`, `exp_`, `ops_`, `perm_`) so a reader knows if it may be deleted.

## 2 · What OpenFeature gives you

OpenFeature is a vendor-neutral specification and SDK API for flags. Your code calls one API; a **provider** translates to the flag system you use, so changing tool means changing the provider, not every call site.

| Concept | Meaning |
|---|---|
| Evaluation API | The call your code makes: get a boolean, string, number or object flag with a default |
| Provider | Adapter to the flag system (a hosted service, a self-hosted server, a file, in-memory for tests) |
| Evaluation context | Data a decision may depend on: user id, tenant, region |
| Hooks | Extension points around an evaluation: validation, logging, telemetry |
| Events | Provider ready, error, configuration changed |

- Worth it when you use more than one flag tool, expect to switch, or want one logging hook for every flag. For a handful of release flags in one app, a plain config value is enough; do not add a layer for its own sake.
- Always pass a **safe default**: the value used when the provider is down. Pick the behaviour that is safe if the flag system fails, and write it in the code review.
- Tests: use an in-memory provider and test both values of every flag that is still alive.
- Never put secrets or personal data in the evaluation context sent to a hosted provider (`pdpa-compliance`).

## 3 · Flag debt: stop it at creation

Every flag created gets, in the same pull request:

1. An owner (a person, not a team name)
2. A kind (section 1) and an **expiry date** for release and experiment flags
3. A ticket "remove flag X" opened at creation, due on the expiry date
4. The two code paths covered by tests

Why: each flag doubles the paths to test, and a flag left in place after rollout is dead code that still breaks.

## 4 · Removing a flag, in order

1. Confirm 100% on for the agreed period (release flags: usually one full release cycle) and no incident open.
2. Delete the losing code path and the flag check in one pull request. Keep the winning path as normal code.
3. Delete the flag in the flag system only after that code is in production, so no old version still reads it.
4. Remove the flag's tests for the old path.

## 5 · Monthly check

- List flags older than their expiry, or with no owner. The list comes from the flag tool or `grep` for the flag prefix.
- A flag with 100% on or 0% for 30+ days and kind release: remove it.
- Count live flags in the release notes or sprint review; a number that only grows is the signal.
- A flag changed in production is a production change: who changed it and when goes in the audit trail, and the approver follows the same rule as a deploy (`SKILL.md` gates).
