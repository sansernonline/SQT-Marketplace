# Renaming, moving or retiring a skill without breaking others

Open before you rename, split, move or delete a skill. Adding a new skill is in [`wiring-and-validator`](wiring-and-validator.md).

Why: other skills, hooks, docs and users' habits point at the old name. A silent rename leaves them pointing at nothing, and nobody sees the failure.

## 1 · Find who depends on the name, before you edit

- Search the whole repo for the old name, not only `skills/`: `grep -rn "<old-name>" plugins scripts docs hooks`.
- Check these places: `uses` / `next` / `follows` links in other skills · `plugins/superuser/hooks/skill-router.json` · `plugins/superuser/skills/superuser/references/triggers.md` · `scripts/sync/file-map-th.json` · the shared lists in `sync-superuser.mjs` and `scripts/build/build-targets.mjs` · evals under `plugins/<plugin>/evals/` · README and CHANGELOG.
- Write down what you expect to break, and commit that note before you start. Compare it with what really broke afterwards.
- List the owners of every plugin that is touched. They review, and they get told.

## 2 · Retire in steps, not at once

1. Create the new skill or skills. Keep the old one.
2. Turn the old skill into a signpost: its `description` says it is retired, names the replacement and gives an end date, and the body asks the one question that picks the replacement. Add `metadata.deprecated: true` and `replaced_by: [...]` (both allowed in `metadata`).
3. Repoint every dependent to the new name, one PR per plugin so each owner can review.
4. After the end date, delete the old skill. Do this only when nothing points to it.

Why not delete at once: people who have not run `claude plugin update` still call the old name, and a vague request such as "write a proposal" has no new skill that matches it. The signpost covers both until the date.

## 3 · Which version number

| Change | Plugin version | Reason |
|---|---|---|
| New skill added, old one untouched | minor | nothing existing breaks |
| Old skill becomes a signpost (same name, still works) | minor | callers still get an answer |
| Rename, move to another plugin, or delete a skill | major | callers using the old name break |
| Typo or wording fix with the same meaning | patch | no behaviour change |

A change that makes the old name stop working counts as breaking. Raise the version on every content change, or `claude plugin update` reports "already latest" ([`wiring-and-validator`](wiring-and-validator.md)).

## 4 · Where to edit after a rename

Run the validator: `node scripts/check/validate-marketplace.mjs`. It reports a `plugin:skill` reference under `plugins/` or `prompt/` that no longer exists, and a bare skill name only inside `prompt/` files; a bare name inside a `SKILL.md` is not caught, so the grep in step 1 still matters. It also runs the `sync-superuser` check, which fails when a `skill-router.json` row names a skill that is gone. Then update `file-map-th.json` and regenerate with `node scripts/sync/sync-file-map.mjs`.

Not yet checked by the validator, so check by hand: links that point to a retired skill, and a retired skill past its end date (idea from the course: warn on both, block on a delete that still has links; `CWN2026 course 00_week01/06_homework/04_skill-discovery-at-scale/README.md`, viewed 2026-12-14).
