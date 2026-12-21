---
name: stack-rust
description: Use when writing or fixing Rust code, Cargo or tokio
---

# stack-rust — Rust that compiles clean, handles errors in types, and is safe to rerun

## Use when
- Writing, changing or testing Rust (CLI · library crate · axum or actix service · tokio async) in any repo.

Not for: writing less → `code-craft` · logging policy → `errors-and-logs` · test framework choice → `test-automation` · schema and migrations → `database-design` · queues → `async-messaging`.

## Steps
1. Read the repo first: `Cargo.toml` (`edition`, `rust-version`, workspace members), `rust-toolchain.toml`, `Cargo.lock`. Use that edition and no newer language features than `rust-version`. A new project uses edition 2024 (https://doc.rust-lang.org/edition-guide/editions/ · checked 2026-12-10). Current stable toolchain number: (รอยืนยัน · ภายนอก: read https://blog.rust-lang.org/ before pinning one).
2. Write code with these patterns:
   - Errors are values: functions return `Result<T, E>`; `?` to pass them up. Library crate: a typed enum (`thiserror`). Binary: `anyhow` with `.context("...")`. Reason: callers can match on a type, and the message says what was being done.
   - `unwrap()` and `expect()` only in tests and for a state that is impossible by construction (with the reason in `expect`); never on input from outside.
   - Borrow before you clone: take `&str` / `&[T]` parameters, return owned values. A `.clone()` added only to silence the borrow checker is a smell; restructure or use `Rc` / `Arc` on purpose.
   - Make wrong states unrepresentable: `enum` for variants, newtypes (`struct OrderId(u64)`) for ids, `Option` for absence; `match` without a `_` arm where the enum may grow.
   - Money: integer satang or `rust_decimal::Decimal` from a string, never `f64`. Time: `chrono` or `time` with a time zone (UTC stored); pass the clock in as a parameter for tests.
   - Thai text: `String` is UTF-8 so `.len()` counts bytes; count with `.chars().count()` (or `unicode-segmentation` for graphemes), and slice only on char boundaries. Files read as UTF-8; legacy cp874 CSV goes through `encoding_rs`.
   - Async (tokio): no blocking call (`std::thread::sleep`, `std::fs`, heavy CPU) inside `async fn`; use `tokio::time::sleep`, `tokio::fs` or `spawn_blocking`. Never hold a `std::sync::Mutex` guard across `.await`. Give every outside call a timeout.
   - `unsafe` only with a `// SAFETY:` comment stating the invariant; none in app code if a safe crate does the job.
3. Run the routine commands:
   ```bash
   cargo fmt --check                              # format · fix with cargo fmt
   cargo clippy --all-targets -- -D warnings      # lint, warnings fail
   cargo test 2>&1 | tail -40                     # whole suite, tail shows the failures
   cargo test refund_over_limit                   # one test by name filter
   cargo build --release 2>&1 | tail -20          # release build when asked
   ```
   Add `--workspace` in a workspace. Keep the repo's own lint settings (`clippy.toml`, `[lints]` in `Cargo.toml`); do not loosen them to pass.
4. Tests: unit tests in `#[cfg(test)] mod tests` beside the code, integration tests in `tests/`, doc tests for public examples. For a bug write the failing test first. Return `Result` from tests to use `?`. Temp files with `tempfile`; no real network (use a trait or `wiremock`); database tests against the production database type (`testcontainers`).
5. Security (principles in `security-gate`): commit `Cargo.lock` for binaries; scan with `cargo audit` (or `cargo deny` if the repo has `deny.toml`); check a new crate's exact name on crates.io before `cargo add`; SQL through bind parameters (`sqlx` / `diesel`), never `format!`; secrets from the environment; resolve user file names and check the result starts with the base directory; run `Command` with an argument list, not `sh -c`.

## Check before done
- [ ] `cargo fmt --check` and `cargo clippy --all-targets -- -D warnings` pass.
- [ ] `cargo test` is green for the whole suite (long output → `> _to_delete/test.txt 2>&1` then `tail -20`).
- [ ] Every new behavior has a test that was red before the fix.
- [ ] No `unwrap()` on outside input; no blocking call or held `std` lock inside `async fn`.
- [ ] Money is not `f64`; stored times have a zone.
- [ ] New dependencies are in `Cargo.lock` and pass `cargo audit`.
- [ ] Confirm it really works before saying done → `ground-rules/principle-prove-it-works`; before sending, `security-gate`.

## References
- [`references/rust-production-patterns.md`](references/rust-production-patterns.md) — open for panic-free error handling, Tokio async pitfalls, and Clippy checks (verified 2026-12-21)
