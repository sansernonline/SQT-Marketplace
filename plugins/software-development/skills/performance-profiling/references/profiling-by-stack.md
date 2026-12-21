# Profiling commands by stack · performance-profiling

Verified official profiling commands (checked `2026-12-21`). Always capture baseline numbers on a repeatable workload before changing code, then re-run the identical command after the fix.

## 1 · Database (PostgreSQL · MySQL · SQL Server)
- **PostgreSQL** (`https://www.postgresql.org/docs/current/using-explain.html`):
  ```sql
  EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT) <your query>;
  ```
  Look for: `Seq Scan` on large tables, huge `actual rows` vs `rows` planner mismatch (run `ANALYZE`), `Buffers: shared read` spikes, or nested loops executing thousands of times.
- **N+1 detection:** enable ORM query logging on 1 request; count SQL queries per HTTP request (a list endpoint issuing `1 + N` queries needs eager loading / batch `WHERE id = ANY(...)`).

## 2 · Python (`cProfile` · `py-spy` · `tracemalloc`)
- **CPU (stdlib, zero install):** `python -m cProfile -s cumtime app_bench.py | head -30` (`https://docs.python.org/3/library/profile.html`)
- **Production sampling (low overhead):** `py-spy top --pid <PID>` or `py-spy record -o flame.svg --pid <PID>`
- **Memory leaks (stdlib):** wrap workload with `tracemalloc.start()` and compare `snap2.compare_to(snap1, 'lineno')[:15]` (`https://docs.python.org/3/library/tracemalloc.html`).

## 3 · Node.js / TypeScript (`--cpu-prof` · `--heap-prof`)
- **Built-in V8 CPU profile** (`https://nodejs.org/api/cli.html#--cpu-prof`): `node --cpu-prof --cpu-prof-dir=_to_delete/prof server.js`
- **Built-in V8 Heap profile:** `node --heap-prof --heap-prof-dir=_to_delete/prof server.js` (take 2 snapshots under steady load to isolate growing retained objects).

## 4 · Go (`pprof` · `go test -bench`)
- **Benchmarks & profiles** (`https://pkg.go.dev/net/http/pprof`):
  ```bash
  go test -bench=. -benchmem -cpuprofile=_to_delete/cpu.out -memprofile=_to_delete/mem.out ./...
  go tool pprof -top _to_delete/cpu.out
  ```

## 5 · .NET / C# (`dotnet-trace` · `dotnet-gcdump`)
- **Official diagnostic tools** (`https://learn.microsoft.com/en-us/dotnet/core/diagnostics/dotnet-trace`):
  `dotnet-trace collect --process-id <PID> --output _to_delete/trace.nettrace` · `dotnet-gcdump collect -p <PID>`
