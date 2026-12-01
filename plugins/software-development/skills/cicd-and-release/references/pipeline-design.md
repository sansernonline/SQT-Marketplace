# Pipeline design: stages, versions, branches, migrations, speed

Moved out of `SKILL.md` because only some runs need it. Section numbers are unchanged.

Contents: [1 Pipeline stages](#1--pipeline-stages) · [3 Versions](#3--a-version-must-trace-back-to-a-commit) · [4 Branches](#4--branches) · [7 Database migration](#7--database-migration-in-the-pipeline) · [10 Fast and trustworthy](#10--the-pipeline-must-be-fast-and-trustworthy)

## 1 · Pipeline stages

| Order | Stage | Blocks when | Acceptable time |
|:--:|---|---|---|
| 1 | Check code format + lint | a rule is broken | < 1 minute |
| 2 | Build | compile fails · a warning set as an error appears | < 3 minutes |
| 3 | Unit test | a test fails · coverage is below the threshold | < 5 minutes |
| 4 | Check dependencies + secrets leaked into git | a high-severity vulnerability or a secret is found | < 2 minutes |
| 5 | Create the artifact + stamp the version | — | < 2 minutes |
| 6 | Deploy to staging | — | |
| 7 | Integration + end-to-end test | a test fails | < 15 minutes |
| 8 | **Human gate** (production only) | nobody has clicked approve yet | |
| 9 | Deploy to production | — | |
| 10 | Post-deploy check | a failed health check triggers an automatic rollback | < 2 minutes |

**Stages 1–5 are CI. They must run on every pull request**, not only at merge.
**Stages 1–5 together should finish within 10 minutes.** If they take longer, people start looking for ways to skip them.


## 3 · A version must trace back to a commit

Use Semantic Versioning (SemVer): `MAJOR.MINOR.PATCH`

| Which number goes up | When |
|---|---|
| MAJOR | a change that breaks the callers (see the table in `api-design`) |
| MINOR | a new capability; old behavior still works |
| PATCH | a bug fix |

- **The git tag is the source of truth.** `v1.4.0` points to exactly one commit.
- Attach the commit hash to the artifact too, for example `1.4.0+abc1234`
- The `/version` endpoint must return the same value (see `web-service-essentials`). A mobile app with no endpoint shows it on the "About" page instead.
- **Exception for Flutter / Android:** the number after `+` in `pubspec.yaml` is the versionCode, which must be an integer, so it cannot hold a hash (see the section "Android / Flutter apps")
- Before 1.0.0, use `0.x` and treat big changes as still allowed


## 4 · Branches

| Style | How | Fits |
|---|---|---|
| **trunk-based** (recommended) | short-lived branches of 1–2 days, merged into `main` often · unfinished work hidden behind a feature flag | most teams · frequent releases |
| release branch | `main` + `release/1.4` for urgent fixes | software that customers install themselves · several versions to maintain at once |
| gitflow | `develop` + `feature` + `release` + `hotfix` | big releases, rarely · usually more complex than needed |

**Rules that hold whichever style you pick:**

- `main` must be deployable at all times
- Protect `main`: require a pull request and a green CI, and never push directly
- Expect merge conflicts on any branch older than 1 week
- Delete the branch right after merging (`gh pr merge --delete-branch`) · turn on "Automatically delete head branches" in the repo's Settings → General on GitHub so it deletes after every PR · a deleted branch can be restored from the PR page


## 7 · Database migration in the pipeline

```
deploy schema (expand) → deploy code → check → deploy schema (contract) in the next round
```

- Run the migration as **its own stage** before the code deploy, not when the app boots
  (if several app instances boot at once, the migrations collide and can corrupt data)
- Use an account that can change the schema only in this stage. The account the app runs with must not be able to change the schema.
- A migration must work with the previous code version too, or rolling back the code will break the system
- Always back up first, and **test that the restore really works**
- **Exception: databases on the user's device** (SQLite · sqflite · drift on mobile) must migrate when the app opens, because there is no other way.
  The rules above apply to server databases shared by several instances. For an on-device migration, write tests that start from every schema version ever released.

For the expand/contract method, see `database-design` item 9.


## 10 · The pipeline must be fast and trustworthy

| Problem | Fix |
|---|---|
| Slow | cache dependencies · run several test sets in parallel · move slow tests to a nightly run |
| Tests with unstable results (flaky) | **quarantine at once** and open a task to fix, because a test that sometimes fails and sometimes passes makes people stop reading results |
| Everyone waits in the queue | add runners · let pull requests run only the relevant parts |
| The build is not the same every time | lock dependency versions (lock file) · pin image versions by digest |

**Metrics worth watching:** how often you release · how long from commit to live ·
what percentage of deploys break · how long recovery takes

**Common symptoms and the first place to look**

| Symptom | Look here first |
|---|---|
| Passes on the machine, fails on CI | lock file not committed · environment variables that exist only locally · file name letter case (Linux tells them apart) · the runner's time zone is UTC |
| Fails sometimes | flaky tests (row above) · jobs running at the same time fight over the same port or database · runner out of memory |
| Slower every week | the cache key changes every time so it never hits · an unpinned image is pulled again · one test suite grows and is not split |
| Deploy is green but nothing changes on the server | reusing an old artifact or the `latest` tag · CDN or reverse proxy cache · an old instance still receives traffic |
| permission denied or an empty secret on a branch or PR | a PR from a fork gets no secrets · environment protection rule · the token expired or its scope is too small |
