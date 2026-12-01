# Release methods and rollback

Moved out of `SKILL.md` because only some runs need it. Section numbers are unchanged.

Contents: [8 Release methods](#8--release-methods) · [9 Rollback](#9--rollback)

## 8 · Release methods

| Method | How it works | Needs | Fits |
|---|---|---|---|
| stop and replace | shut down → replace → start | nothing | internal systems · can shut down at night |
| **rolling** | replace machines one at a time | a reliable health check · both versions can run together | the default for systems that run several instances |
| blue-green | bring up the whole new set, then switch traffic | 2 times the resources, temporarily | must roll back within seconds |
| canary | release to 5% of users first, then widen 5 → 25 → 100% by the numeric criteria below | metrics that split by version | large systems · high risk |

> **Rolling has a point people often forget:** during the deploy, the old and new versions serve at the same time.
> The API and schema must therefore work with both versions. If you did not design for this, some users will hit errors on every deploy.

**Criteria for widening a canary (numeric, agreed before the deploy).** Use burn rate (the rate at which the error budget is spent) by the formula in [`incidents-and-monitoring`](../../incidents-and-monitoring/SKILL.md) section 4.1, measured on the new version's traffic only. Do not copy the formula here.

| Step | Traffic | Hold at least | Widen when (all must pass) |
|---|---|---|---|
| 1 | 5% | 30 minutes and at least 1,000 requests | short-window burn rate < 1 · p95 (95th percentile) latency no more than 1.2 times the old version (starting value, not yet measured) · health check passes on every machine |
| 2 | 25% | 1 hour | same criteria again |
| 3 | 100% | watch the first hour | short-window burn rate < 1 |

The hold time and the minimum request count are starting values, not yet measured. Adjust them to real traffic. If traffic is too low to reach 1,000 requests in 30 minutes, hold longer until it does. Do not lower the criteria. For a system with no SLO (Service Level Objective), use this criterion instead: the new version's errors ≤ max(2 times the old version, the old version + 0.5 percentage points) (starting value, not yet measured).

A **feature flag** (a switch that turns a feature on or off) separates "releasing the code" from "turning the feature on".

- You can merge unfinished code into `main` with the flag off
- Turn it on for some groups first, and turn it off instantly without a deploy
- **A flag needs an expiry date**, because a flag left for 1 year becomes two code paths that nobody dares to delete.
  Remove it within 2 sprints after it reaches 100%.


## 9 · Rollback

**Set the criteria in advance.** Do not decide while everyone is panicking and arguing over whether to wait a little longer. Use the burn rate from [`incidents-and-monitoring`](../../incidents-and-monitoring/SKILL.md) section 4.1 instead of "errors above X%":

| Condition (new version's traffic) | Action |
|---|---|
| burn rate ≥ 14.4 over both the 1-hour and the 5-minute windows | roll back at once, without waiting for anyone |
| burn rate ≥ 6 over both the 6-hour and the 30-minute windows | roll back and open an incident |
| burn rate 1–6 | stop widening, stay at the current step, have a person look |
| p95 latency above 2 times the old version for 10 minutes (starting value, not yet measured) or the health check fails | roll back |

During a 5% canary, when the 1-hour window is not yet full, you may use the short window (5 minutes) with the 14.4 criterion. But the request count must first reach the minimum for that step before you trust the number.

| Required | Criterion |
|---|---|
| Rollback command | works with a single command |
| Time taken | under 5 minutes |
| **Real rehearsal** | at least once a quarter, on staging |
| Data | a migration already applied must not break the old code |

> **A rollback that has never been rehearsed is the same as no rollback**, because you find out it does not work at the moment you need it.

- No Friday-evening deploy while the team cannot yet roll back with a single command.
- No manual deploy by following steps in a Word file: on the day the author is out sick, nobody can deploy.
