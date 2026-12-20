# Slow code, caching and N+1 on the application side

Open when a page or API is slow because of how the code talks to the database, or someone proposes a cache. Measure first with playbook [`performance`](../../../playbooks/playbook-performance.md). Query plans, indexes and paging are in [`stack-sql/references/performance.md`](../../stack-sql/references/performance.md); schema mistakes are in [`database-design/references/anti-patterns.md`](../../database-design/references/anti-patterns.md). This file covers what those do not.

## 1 · Spot an N+1

N+1 means 1 query loads a list, then 1 more query runs for each row; the definition and the SQL-side fix are in [`stack-sql/references/performance.md`](../../stack-sql/references/performance.md). This section is about finding it from application code.

- Turn on the ORM (Object-Relational Mapper) SQL log in a dev or test run and load one screen. Count the statements.
- Look for the same statement repeated with a different id, and for a query inside a `for` loop or a `map` callback.
- Write a test that asserts the query count for the hot path (for example "at most 3 queries"), so it cannot return unseen.
- In production, use the slow-query log or the database's statistics view and look at calls per request, not only time per call.

## 2 · Fix it: eager load or batch load

| Situation | Fix |
|---|---|
| The screen always needs the children | Eager load with the ORM: `Include` (EF Core) · `selectinload` (SQLAlchemy) · `include` (Prisma) |
| Several parents, children needed sometimes | Batch load: collect the ids, run 1 query with `WHERE parent_id IN (...)`, group the rows in memory |
| Only a count or a sum is needed | Do it in SQL with `GROUP BY`; never load rows to count them |
| One-to-many with wide parents | Prefer a separate query (`selectinload` style) over a join, because a join repeats the parent columns on every child row |
| GraphQL or a nested API | Use a per-request batching loader (the DataLoader pattern) for each relation |

Eager loading everything "just in case" is also a bug: it loads data nobody shows. Load what the screen uses, and select only the needed columns when rows are wide.

## 3 · Other slow-code causes to check before caching

- A query or HTTP call inside a loop: lift it out and do it once.
- Reading a whole table into memory to filter it: filter in SQL.
- Calling an outside service one item at a time when it has a batch endpoint.
- Work that does not need to block the user (email, report, resize): move it to a background job.
- No timeout on an outside call: one slow dependency then holds every thread.
- Memory or CPU high rather than slow queries (whole-file loads, unbounded lists, polling loops): see `light-on-ram-and-cpu.md`.

## 4 · When to cache, and when not to

Cache only after the fixes above are done and the measurement still misses the target. A cache hides a slow path; it does not repair it.

| Cache | Do not cache |
|---|---|
| Read far more often than written | Data that must be exact now (balance · stock at checkout · permissions) |
| Expensive to compute or fetch, and the same for many users | Data unique per request, so the hit rate is near 0 |
| A little staleness is acceptable, and you can say how much | Anything you cannot invalidate or expire |
| An outside service with a rate limit | A fast query that an index would fix |

Start with the smallest place that works: a value held in memory for one request, then a process-local cache, then a shared cache (Redis · Memcached) only when you run more than one process. Mark the shortcut per `code-craft` rule 3.

## 5 · Cache key, TTL and invalidation

- **Key** holds everything that changes the answer: a version prefix, the entity, the id, and any parameter such as language, tenant, role or page (`v2:product:42:lang=th`). A missing part leaks one user's data to another. Never put a secret or personal data in the key text.
- **TTL** (time to live) is a business decision: "price may be up to 5 minutes old". Pick it from how stale the data may be, not from habit. Add random jitter (for example ±10%) so many keys do not expire together. Give every key a TTL, so a forgotten key cannot live forever.
- **Invalidate** in one of 3 ways: let the TTL run out (simplest, accept staleness) · delete or update the key in the same code path that writes the data, after the database commit and not before · bump the version in the key prefix to drop a whole group at once. Name the writer of each cached value in a comment; a cache with no known writer will go stale.
- Cache a "not found" result too, with a short TTL, or repeated misses hit the database every time.

## 6 · Stampede (many requests rebuild one expired key at once)

When a popular key expires, hundreds of requests miss together and all hit the database.

- **Single flight**: the first request rebuilds and the others wait for it (a lock per key, or an in-process promise map).
- **Serve stale while refreshing**: keep a soft TTL shorter than the hard TTL; after the soft TTL, return the old value and refresh in the background.
- **Jitter** the TTL, and **warm** known hot keys before a launch or deploy.
- Put a timeout on the lock so a crashed rebuilder cannot block the key forever.

## 7 · Prove it

Record before and after for the same data: query count, latency (median and 95th percentile), and for a cache the hit rate. A cache with a hit rate under about 50% on a hot path is usually not worth its cost, so drop it (a starting value, not measured here). Test once with the cache cold, once warm, and once after a write to confirm the old value is gone.
