---
name: performance-profiling
description: Use when profiling slow code, high CPU, memory leaks or DB bottlenecks
---

# performance-profiling — measure the real bottleneck first, then prove the speedup

> **One rule:** never guess where time or memory goes; capture a baseline profile before changing a line of code, and re-measure on the same workload after the fix.

## Use when
- An API endpoint, batch job, worker, or script is slow, timing out, spiking CPU, or leaking memory.
- Proving an app is light while idle: CPU, RAM and leaks of a running program (`scripts/idle-check.mjs`).
- Investigating slow SQL queries, N+1 query patterns, lock contention, or high garbage-collection pauses.

Not for: browser Core Web Vitals, Lighthouse, or WCAG checks → `web-audit` · writing k6/load test scripts from scratch → `test-automation` · schema design for a new table → `database-design`.

## Steps

1. **Define the target and baseline.** Record the exact workload (input size, concurrency, environment) and baseline numbers: p50 / p95 / p99 latency, throughput, peak RSS memory, or CPU %. If no measurement exists, mark `(รอยืนยัน)` and give the exact 1-line profiling command first.
2. **Profile at the right layer (cheapest first):**
   - **Database:** `EXPLAIN (ANALYZE, BUFFERS)` (PostgreSQL) or execution plan (SQL Server/MySQL); check sequential scans on large tables, missing composite indexes, and N+1 loops from ORM logs.
   - **CPU:** language profiler (`py-spy` / `cProfile` for Python · `node --cpu-prof` / `0x` for Node · `dotnet-trace` for .NET · `go tool pprof` for Go). Focus only on functions taking > 10% of total wall time.
   - **Memory:** compare two heap snapshots separated by steady-state traffic (`tracemalloc`, `--heap-prof`, `dotnet-gcdump`, `pprof heap`) to isolate growing retained objects.
   - **Idle:** `node scripts/idle-check.mjs --pid <pid> --seconds 60 --max-cpu-pct 1 --max-mem-mib <budget>` measures the program with all its children; run it visible, then minimised, then after repeating the main job. What to fix: `code-craft` `references/energy-and-idle.md`.
3. **Fix the top bottleneck only** (eliminate N+1 via batching/joins, stream large files instead of loading into RAM, add the exact covering index, bound caches with TTL/max-size). Avoid micro-optimizing cold paths.
4. **Verify before vs after** on the identical workload and dataset, and run the existing test suite to prove behaviour did not change. Report baseline → after → delta with date and command used.

## Check before done
- Baseline and after-fix measurements were run on the same workload (or marked `ยังไม่ได้ตรวจ` with the exact command to run).
- The fix targets a measured hotspot rather than a guessed one.
- No unbounded in-memory cache or correctness regression was introduced.

## References
- [`scripts/idle-check.mjs`](scripts/idle-check.mjs) — CPU and RAM of a running program and its children on Windows or Linux, exits 1 when over the budget given; `--self-test` checks the sums
- [`references/profiling-by-stack.md`](references/profiling-by-stack.md) — verified CPU, memory, and SQL profiling commands for PostgreSQL, Python, Node.js, Go, and .NET (checked 2026-12-21)
