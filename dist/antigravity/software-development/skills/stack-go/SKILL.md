---
name: stack-go
description: Use when writing or fixing Go code, modules or goroutines
---

# stack-go — Go that is plain, handles every error, and does not leak goroutines

## Use when
- Writing, changing or testing Go (CLI · `net/http` service · worker · library module) in any repo.

Not for: writing less → `code-craft` · logging policy → `errors-and-logs` · test framework choice → `test-automation` · schema and migrations → `database-design` · queues → `async-messaging`.

## Steps
1. Read the repo first: `go.mod` (`go` and `toolchain` lines), `go.work`, `.golangci.yml`, `Makefile`. Use no language feature newer than the `go` line. Supported releases (checked 2026-12-10 · https://go.dev/doc/devel/release): 1.27 (released 2026-08-19) and 1.26; 1.25 and older are unsupported; a new project starts on the newest supported release. Check the page again before relying on this.
2. Write code with these patterns:
   - Every `error` is handled or returned; never `_ =` it away. Wrap with context: `fmt.Errorf("load order %d: %w", id, err)`; compare with `errors.Is` / `errors.As`, not `==` on strings.
   - `context.Context` is the first parameter of anything that does I/O or waits; pass it down, never store it in a struct. Give outside calls a deadline (`context.WithTimeout`); `http.Client{Timeout: ...}`, never `http.DefaultClient` for outside hosts.
   - Small interfaces defined where they are used; accept interfaces, return concrete types. Package names short, lowercase, no `util`.
   - Goroutines: every one has an owner that waits for it and a way to stop (context cancel or closed channel). Use `errgroup` for a fan-out; the sender closes the channel. Never write to a map from several goroutines without a lock.
   - Loop variables are per iteration since Go 1.22 (check `go.mod` says 1.22+ before relying on it).
   - `defer f.Close()` right after a successful open; `defer` in a loop runs at function end, so move the body into a function.
   - Money: integer satang, never `float64`. Time: `time.Now().UTC()`, show with `time.LoadLocation("Asia/Bangkok")`; pass a clock function in for tests.
   - Thai text: `len(s)` counts bytes; use `[]rune(s)` or `utf8.RuneCountInString`; files are read as UTF-8, legacy cp874 goes through `golang.org/x/text/encoding/charmap`.
3. Run the routine commands:
   ```bash
   gofmt -l .                       # lists unformatted files · fix with gofmt -w .
   go vet ./...                     # built-in checks
   golangci-lint run                # only if the repo has .golangci.yml
   go test ./... 2>&1 | tail -40    # whole suite
   go test -race ./...              # data races; run before done on concurrent code
   go test -run TestRefundOverLimit ./internal/order   # one test
   ```
4. Tests: table-driven with `t.Run` subtests, `t.Parallel()` where safe, `t.TempDir()` for files, `t.Setenv` for env, `httptest.NewServer` for HTTP (no real network), `testcontainers-go` of the production database type. For a bug write the failing test first. Use `testing` plus `testify` only if the repo already has it.
5. Security (principles in `security-gate`): scan with `govulncheck ./...`; commit `go.sum`; check a new module path exactly before `go get`; SQL through placeholders (`$1` / `?`), never `fmt.Sprintf`; secrets from the environment; resolve user file names and check the result stays under the base directory (`os.Root` on Go 1.24+ or `filepath.Rel`); `exec.Command` with an argument list, not `sh -c`; use `crypto/rand`, not `math/rand`, for tokens.

6. Container/serving: set `GOMEMLIMIT` 5-10% below the container memory limit, and set `GOMAXPROCS` yourself when there is no CPU limit (`infra-and-deploy` `references/runtime-memory-settings.md`).

## Check before done
- [ ] `gofmt -l .` prints nothing; `go vet ./...` and the repo's linter pass.
- [ ] `go test ./...` is green for the whole suite, and `-race` is clean on concurrent code (long output → `> _to_delete/test.txt 2>&1` then `tail -20`).
- [ ] Every new behavior has a test that was red before the fix.
- [ ] No ignored `error`; every goroutine has an owner and a stop.
- [ ] Every outside call has a deadline.
- [ ] Money is not `float64`; stored times are UTC.
- [ ] `govulncheck ./...` is clean and `go.sum` is committed.
- [ ] Confirm it really works before saying done → `ground-rules/principle-prove-it-works`; before sending, `security-gate`.

## References
- [`references/go-production-patterns.md`](references/go-production-patterns.md) — open for goroutine leak prevention, `%w` error wrapping, and race-detector testing (verified 2026-12-21)
