# Schema anti-patterns

Moved out of `SKILL.md`: open it to review a schema against the common mistakes (section 12).

## 12 · Anti-patterns

- **One table that stores everything** (`entity` / `attribute` / `value`): every query becomes hard.
- **`varchar(255)` on every column**: this number means nothing. Set it from real data.
- **Several values in one column**, such as `"1,4,7"`: cannot search it, cannot add a constraint. Use a join table.
- **No foreign key because "the app takes care of it"**: one day you will have orphan rows.
- **An index on every column just in case**: writes get slower and storage bloats, with no one benefiting.
- **`SELECT *` in real code**: the code breaks every time a column is added.
- **Business logic in triggers**: problems are untraceable, because nobody sees it running.
- **A migration that also writes data**, mixed with the structure change: on rollback the data is lost.
- **Changing the schema on production by hand**: at the next deploy the schema will not match.
