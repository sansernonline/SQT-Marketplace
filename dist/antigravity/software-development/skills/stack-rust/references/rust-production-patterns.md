# Rust production patterns: async Tokio, errors & Clippy · stack-rust

Verified against official Rust & Tokio documentation (`https://doc.rust-lang.org/book/`, `https://tokio.rs/tokio/tutorial`, checked `2026-12-21`).

## 1 · Error handling without panics
- Avoid `.unwrap()` and `.expect()` in production request/worker paths (acceptable only in tests or proven-infallible compile-time invariants with a reason).
- Use `thiserror` for structured library/domain error enums and `anyhow` for application binaries/CLIs where rich context (`with_context(...)`) matters.

## 2 · Async Tokio pitfalls
- **Never block the Tokio async runtime thread:** move CPU-heavy loops, synchronous filesystem I/O, or blocking C FFI calls into `tokio::task::spawn_blocking`.
- **Never hold a `std::sync::MutexGuard` across an `.await` point** (risks deadlocks and fails `Send` bounds); either drop the lock before `.await` or use `tokio::sync::Mutex` only when locking across `.await` is genuinely required.
- Put explicit timeouts (`tokio::time::timeout`) around every network call and bound channels (`tokio::sync::mpsc::channel(cap)`) so slow consumers cannot exhaust RAM.

## 3 · Verification commands
- Run `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, and `cargo test` before closing any Rust change.
