<!-- merged from skill `background-jobs` on 2026-11-27 · description was: Use when work runs outside the request in queues or schedules -->
# Background jobs

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When to use another skill, or use it alongside](#when-to-use-another-skill-or-use-it-alongside)
- [1 · What belongs in the background](#1--what-belongs-in-the-background)
- [2 · Choose a mechanism](#2--choose-a-mechanism)
- [3 · Running again must not repeat the effect](#3--running-again-must-not-repeat-the-effect)
- [4 · Retry and dead jobs](#4--retry-and-dead-jobs)
- [5 · Scheduled jobs](#5--scheduled-jobs)
- [6 · Long jobs the user waits on](#6--long-jobs-the-user-waits-on)
- [7 · What to measure](#7--what-to-measure)
- [8 · Payload](#8--payload)
- [9 · Durable workflow for agent jobs that run long or wait for human approval](#9--durable-workflow-for-agent-jobs-that-run-long-or-wait-for-human-approval)
- [10 · One outbox table, many workers, an urgent lane](#10--one-outbox-table-many-workers-an-urgent-lane)
- [11 · Backlog ceiling](#11--backlog-ceiling)
- [References](#references)

> **The one rule:** every background job must be **safe to run again without repeating its effect**,
> because it will certainly run again: the machine dies halfway · a person clicks again · the system retries by itself.

## When to use this skill

- Work the user should not have to sit and wait for: sending email, building a report, importing a file
- Scheduled work: a daily summary, month-end closing, deleting expired data
- Calling an external system that is slow or often down
- A jammed queue, or jobs that vanish with nobody noticing

## When to use another skill, or use it alongside

| Task | Skill | |
|---|---|---|
| Timeouts and retries for ordinary requests | `errors-and-logs` | instead |
| Metrics and alerts | `incidents-and-monitoring` | instead |
| Events across several services through Kafka (several consumers read the same event · history is kept) | `kafka-streaming.md` | instead |
| A job queue through RabbitMQ (several workers · retry · dead letter · needs a real broker) | `rabbitmq-messaging.md` | instead |
| Importing Excel/CSV files as the main job | `data-import-export` | instead |
| Sending email/SMS as the main job | `notifications.md` | instead |
| Designing an agent system (Loop · Graph · Dynamic · choosing a framework) | `ai-engineering` → [`agent-systems.md`](../../ai-engineering/references/agent-systems.md) | alongside |

---

## 1 · What belongs in the background

| Send to the background | Do inside the request |
|---|---|
| Takes more than 1–2 seconds | Fast, and the user must see the result at once |
| Calls an external system that can fail | Permission checks · data validation |
| The user does not wait for the result (email, notification) | The result is what they clicked to see |
| Many items done as a batch | |

> **Do not move work to the background just because it is slow.** If the user must see the result before moving on,
> moving it adds a waiting screen, a notification, and a place to store results.
> Sometimes making it faster is much cheaper (see `code-craft`).

---

## 2 · Choose a mechanism

| Mechanism | Fits | Watch out for |
|---|---|---|
| **Job table in the database** | small to medium systems · up to a few thousand jobs a day | you must write the job picker yourself · watch for workers fighting over jobs |
| **A real queue** (Redis · RabbitMQ · Amazon Simple Queue Service (SQS)) | many jobs · need built-in retry and dead letter | one more thing to look after |
| In-app scheduler (cron in code) | scheduled work with a single instance | **several instances will run it at the same time** · see section 5 |
| Platform scheduler | scheduled work on the cloud | |

**If the system is still small, always start with a table in the database,** because PostgreSQL's `SELECT ... FOR UPDATE SKIP LOCKED`
lets several workers pick jobs at once safely, with no new system to add.

**Every job needs at least:** `id` · `type` · `payload` · `status` · `attempts` ·
`run_after` · `locked_by` · `locked_at` · `last_error` · `created_at`

---

## 3 · Running again must not repeat the effect

Almost every queue system guarantees only "delivered at least once", **not exactly once**.

| Method | How to use it |
|---|---|
| **Duplicate-blocking key** | a unique constraint on `(job_type, business_key)` makes a duplicate job fail to insert |
| **Check state before acting** | "if the email for this purchase order was already sent, stop" |
| **Pass on an idempotency key** | when calling an external API (see `api-design`) |
| **Set a new value, do not add to the old one** | `set status = 'paid'` is safer than `balance = balance + 100` |

> **A job that adds to a value or sends something outside costs real money if it runs twice.**
> Two emails are only annoying, but two money transfers are a big problem.

---

## 4 · Retry and dead jobs

These numbers are for jobs in a queue · for retries outside a queue use [`errors-and-logs`](../../errors-and-logs/SKILL.md) §4: service-to-service calls use 3 tries at 1/2/4 seconds · when a person waits on the screen → at most 1 retry, then let them press again

```
fail → wait 1 min → fail → wait 4 min → fail → wait 16 min → 4th failure → dead letter
```

| Rule | Detail |
|---|---|
| **Always set a cap** | 3–5 tries · with unlimited retries a single job can jam the queue |
| Increase the wait each round (a fixed multiple such as ×4) + a little randomness | same as `errors-and-logs` |
| Bad data needs no retry | a malformed payload stays the same however many times you try |
| **A job that has run out of tries goes to one place** | dead letter (where jobs that failed until they ran out of tries are kept), keeping the full payload and the last error |
| A person must watch the dead letter | **alert when a new job arrives there**, do not wait for a customer to complain |
| It can be run again | after fixing the cause, you can re-run from the dead letter without writing a script |

**A job stuck because a worker died** needs an unlocker.
If a job's `locked_at` is older than N minutes, treat it as having nobody working on it, and unlock it so another worker picks it up.

**Job state is a state machine, not a boolean** — every mechanism in section 2 must be able to say which state a job is in: `queued → running → succeeded`, or `running → failed (attempts < cap) → queued`, or `failed → dead` · keep `attempts` · `locked_at` · `last_error` · `finished_at` with the job · move only along the arrows above (a `succeeded` job cannot go back to `running`; create a new job) · the admin screen and the dead letter read from this state in one place

---

## 5 · Scheduled jobs

> **With several instances, a scheduled job runs several times at once.**
> A summary report sent 3 times, or money charged 3 times, comes from this.

| Method | Use when |
|---|---|
| Lock in the database (advisory lock) | you can do it right away with nothing added |
| The platform scheduler calls an endpoint | on the cloud · Kubernetes CronJob |
| A scheduler that supports several instances directly | Quartz · Hangfire |

**Rules for scheduled jobs:**

- **Take the time range as a parameter**, so you can re-run missed dates without changing code
- If a run is missed, you must be able to catch up, not skip it for good
- State the time zone clearly: "every midnight" in which zone (see `i18n-and-locale`)
- **Record which runs succeeded**, do not infer it from logs

---

## 6 · Long jobs the user waits on

| Needed | Detail |
|---|---|
| Job id | return it the moment the job is accepted · the user uses it to ask about progress |
| State | `queued` · `running` · `succeeded` · `failed` · `cancelled` |
| Progress | "340 of 1,200 items done" (ทำแล้ว 340 จาก 1,200 รายการ), not a blind spinner |
| Cancellable | the job must check for a cancel signal regularly |
| Result | keep it available to download, with an expiry date |
| Notify when done | email or an in-system notification (see `notifications.md`) |

**Split a big job into small pieces.** For example, import 50,000 rows as sub-jobs of 500 rows each,
because a single 40-minute job that fails at minute 39 must start over from the beginning.

---

## 7 · What to measure

| Metric | Alert when |
|---|---|
| Jobs waiting in the queue | keeps growing and does not fall |
| Wait time in the queue (p95 · 95% of jobs wait no longer than this) | above what was promised |
| Failure rate | above the threshold |
| **Count in the dead letter** | **rises, even by just one** |
| Scheduled runs that did not run | a run was skipped |
| Jobs stuck in the running state for an unusual time | more than N times the normal |

> **A jammed queue is completely silent.** The API still answers 200 to every request and the health checks are all green,
> but no email has gone out for 3 hours. You see it only if you measure.

---

## 8 · Payload

- **Send the id, not the whole data block, in the payload** — the job reads it itself, so it gets the latest data too

---

## 9 · Durable workflow for agent jobs that run long or wait for human approval

An agent job that runs tens of minutes, calls an LLM and tools many times, or pauses for approval across days cannot use a plain queue, because a failure at step 8 of 10 means starting over and paying the token cost again · use an engine that records the result of every step and resumes from the same point

- [`durable-workflow.md`](durable-workflow.md) — open before choosing an engine (Temporal · Step Functions · checkpointer) or writing replayable code

---

## 10 · One outbox table, many workers, an urgent lane

Rule: pick and mark a job in one transaction, so two workers never get the same row. Reason: `SKIP LOCKED` only protects rows locked inside an open transaction.

```sql
BEGIN;
-- 1. serialize the "whose turn" decision (one row, locked briefly)
SELECT urgent_streak FROM outbox_state WHERE id = 1 FOR UPDATE;
-- 2. app sets :want_urgent = (urgent_streak < :max_urgent_streak)
WITH next AS (
  SELECT id FROM outbox
  WHERE status = 'queued' AND run_after <= now()
  ORDER BY (urgent = :want_urgent) DESC, created_at   -- wanted lane first, else the other
  LIMIT 1
  FOR UPDATE SKIP LOCKED)
UPDATE outbox o SET status = 'running', locked_by = :worker, locked_at = now(), attempts = attempts + 1
FROM next WHERE o.id = next.id RETURNING o.*;
-- 3. same transaction: urgent picked → urgent_streak + 1 · normal picked → urgent_streak = 0
UPDATE outbox_state SET urgent_streak = CASE WHEN :picked_urgent THEN urgent_streak + 1 ELSE 0 END WHERE id = 1;
COMMIT;
```

- **Keep the streak in the database,** never in worker memory. Reason: with many workers, each local counter sees only its own picks, so the limit is wrong.
- Rule: after `max_urgent_streak` urgent picks in a row, the next pick prefers a normal job. If no normal job waits, urgent jobs may continue. Reason: urgent work is first, but normal work must not starve.
- The row lock in step 1 makes the pick order strict, at the cost of one short lock per pick. If that is too slow, drop strictness: allow the limit to be off by the number of workers.
- Do the slow work (HTTP call) after `COMMIT`. Reason: a long transaction holds the lock and blocks every other worker.
- Use the unlocker in section 4 for rows left `running` by a dead worker.

**Example values** (not standards): urgent : normal = 4 : 1, so `max_urgent_streak = 4` · source: CWN2026 course 05_Final_Homework/README.md, viewed 2026-12-13.

---

## 11 · Backlog ceiling

Rule: count unfinished jobs and reject a whole new batch that would pass the ceiling. Reason: a partly accepted batch leaves the caller guessing which items to resend.

- **Count** = jobs in `queued` + `running`. Reason: a job already running still uses worker capacity.
- **Accept** a batch of size `n` when `P + n <= ceiling`, where `P` is the current count. Otherwise reject all `n` with `429` and `Retry-After`. Take a lock before counting (lock the `outbox_state` row `FOR UPDATE`, or `pg_advisory_xact_lock`), then count and insert in the same transaction. Reason: at the default READ COMMITTED level, two batches that count at the same moment do not see each other's uncommitted rows, so both pass.
- **Retry-After** = (excess ÷ drain rate), where excess = `P + n - ceiling` and drain rate = jobs the system finishes per unit of time. Round up, and set a floor so callers do not poll at once. Reason: the excess is what must leave the queue before this batch fits.
- **Decide in the spec whether urgent jobs count.** Counting them lets urgent work push normal batches out. Not counting them means urgent work is never rejected by the ceiling, but the real backlog can exceed it. Write the choice down, and say whether urgent batches face the ceiling too.
- Response shape: see `web-service-essentials` error format and `api-design` §429 notes.

**Example values** (not standards): ceiling 200 · drain rate 8 jobs per minute · `Retry-After` = max(60, ceil(excess ÷ 8) × 60) seconds · urgent jobs not counted and never rejected by the ceiling · source: CWN2026 course 05_Final_Homework/README.md, viewed 2026-12-13.

## References

- [`sources.md`](sources.md) — open to re-check dated figures, prices and rules, and their sources
