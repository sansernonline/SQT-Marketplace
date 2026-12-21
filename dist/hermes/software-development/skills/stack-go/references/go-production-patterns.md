# Go production patterns: concurrency, errors & testing · stack-go

Verified against official Go documentation (`https://go.dev/doc/effective_go`, `https://go.dev/blog/go1.13-errors`, checked `2026-12-21`).

## 1 · Concurrency & goroutine leak prevention
- **Every goroutine must have a clear owner and exit condition.** Always pass `context.Context` as the first parameter (`ctx context.Context`) and select on `<-ctx.Done()` in loops and channel sends.
- **Never use `http.DefaultClient` in production** (it has zero timeout); construct an `&http.Client{Timeout: ...}` with explicit transport timeouts.
- **Run race detector in CI:** `go test -race ./...` catches unsynchronized map/slice writes that unit tests miss.
- Use `errgroup.WithContext(ctx)` (`golang.org/x/sync/errgroup`) to bound fan-out (`g.SetLimit(n)`) and cancel sibling goroutines on the first error.

## 2 · Error wrapping & inspection
- Wrap errors with `%w` (`fmt.Errorf("load order %s: %w", id, err)`) so callers inspect via `errors.Is` and `errors.As` instead of string matching.
- Log or return an error — never both at the same layer (prevents duplicate log noise; aligns with `errors-and-logs`).

## 3 · Testing & static checks
- Use table-driven tests with `t.Run(tc.name, ...)` and `t.Parallel()` where state is isolated.
- Run `go vet ./...` and `go test -race -count=1 ./...` before handoff (`-count=1` bypasses cached test results).
