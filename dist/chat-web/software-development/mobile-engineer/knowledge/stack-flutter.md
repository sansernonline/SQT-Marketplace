# skill: stack-flutter

Use when writing or fixing Flutter or Dart code, widgets, state, tests, intl or Thai text in an app

# stack-flutter — Flutter and Dart that is null-safe, easy to test, and safe to ship

## Use when
- Writing, changing or testing Flutter or Dart code (widgets · state · platform channels · l10n) in any repo.

Not for: choosing native vs cross-platform, offline sync, push → `mobile-engineering` · signing, Play tracks, `pubspec` version number, CI → `cicd-and-release/references/android-flutter.md` · writing less, naming → `code-craft` · catching errors, logging → `errors-and-logs` · general i18n rules (Thai dates, Buddhist year, money) → `i18n-and-locale` · secrets and OWASP principles → `security-gate` · screen design → `ui-craft`.

## Steps
1. Read `pubspec.yaml` (`environment: sdk:`) and `analysis_options.yaml`; use the SDK constraint and the state package the repo already has. Never add a second state library or a second router to a repo that has one. Check the pinned SDK with `flutter --version` before using newer syntax.
2. Null safety: non-nullable types by default; `?` only when absence is real. Prefer a null check that promotes (`final x = this.x; if (x == null) return;`) over `!`; use `late` only for a field assigned before first read (reason: both move the check to runtime and crash there). Model "loading / data / error" as a sealed class or enum, not three nullable fields. Source: https://dart.dev/null-safety/understanding-null-safety (checked 2026-12-02).
3. Widgets:
   - Small widgets as classes, not helper methods that return `Widget` (reason: a class gets its own rebuild boundary and `const`).
   - `const` on every constructor and widget instance that can be (turn on `prefer_const_constructors` and `prefer_const_literals_to_create_immutables`).
   - Fields `final`; `Key` passed to `super`; `ListView.builder` for long lists; `setState` only for state local to one widget.
   - Dispose what you create (`TextEditingController` · `AnimationController` · `StreamSubscription` · `FocusNode`) in `dispose()`.
   - Colors and text styles from `Theme.of(context)`, not literals.
4. State and layers: the official guide splits the app into a UI layer (views + view models, 1 view model per view) and a data layer (repositories as the source of truth, services with no state); views hold no business logic; repositories never know each other; add a domain layer only when needed. The guide names no state package: https://docs.flutter.dev/app-architecture/guide (checked 2026-12-02). Default for a new app: a view model class exposing state through `ChangeNotifier` or `ValueNotifier`, repositories passed in through the constructor (`ValueNotifier` is a listed built-in option at https://docs.flutter.dev/data-and-backend/state-mgmt/options, checked 2026-12-02; `ChangeNotifier` + `ListenableBuilder` as the pairing is `(ยังไม่ได้ตรวจ)`). In a repo that uses Riverpod, Bloc or Provider, keep it.
5. `BuildContext` across async gaps: after any `await`, check `if (!context.mounted) return;` before using `context` (inside a `State`, check `mounted`); or read `Navigator.of(context)` / `ScaffoldMessenger.of(context)` into locals before the `await`. Never store a `BuildContext` in a field or view model. Rule `use_build_context_synchronously`: https://dart.dev/tools/linter-rules/use_build_context_synchronously (checked 2026-12-02).
6. Lints and commands (run from the app root; `melos` only if the repo has it):
   ```bash
   dart format .                  # format (add --set-exit-if-changed in CI)
   flutter analyze                # must be 0 issues in files you changed
   flutter test 2>&1 | tail -40   # whole suite, tail only
   flutter test test/cart_test.dart --plain-name "adds item"   # one test
   dart run build_runner build --delete-conflicting-outputs    # only if the repo uses codegen
   ```
   Lint set: `flutter_lints` or `very_good_analysis`, whichever the repo has (new repo: what `flutter create` generates; current default `(ยังไม่ได้ตรวจ)`). Do not silence a lint with `// ignore:` without a 1-line reason.
7. Tests, in this order of cost: plain Dart unit test for view models and repositories (fake the repository, not the framework) → `testWidgets` with `pumpWidget` / `find` / `tap` / `pump` → golden test with `matchesGoldenFile` → `integration_test` on a device for a few key flows. Write the failing test first for a bug. Goldens: generate and compare on the same OS in CI, review every changed PNG, update with `flutter test --update-goldens`. Flags and examples are `(ยังไม่ได้ตรวจ)` (https://docs.flutter.dev/testing/overview checked 2026-12-02 covers the test types only); more in [`test-automation/references/per-stack.md`](../test-automation/references/per-stack.md).
8. Secrets and storage (principles in `security-gate`): anything in the app bundle, `--dart-define` or `.env` asset can be extracted from the binary, so put no API secret or private key in the app; call your own backend that holds the secret. Tokens and user secrets go in `flutter_secure_storage` (Keychain on iOS and macOS, Keystore-based ciphers on Android), never `shared_preferences`. On Android set `android:allowBackup="false"` or exclude its files, else restore fails with `InvalidKeyException`. Check the current version and minSdk on pub.dev before pinning: https://pub.dev/packages/flutter_secure_storage (checked 2026-12-02: 11.2.0, minSdk 23). Log no tokens, Thai national ID or phone number (`pdpa-compliance`). `https` only; certificate pinning only if the owner asks.
9. Platform channels: only when no maintained plugin exists. One channel per feature, a name like `com.company.app/battery`, the Dart side wrapped in a repository so views never see `MethodChannel`; validate every argument and result map on the Dart side at the boundary and catch `PlatformException` there; keep the Kotlin and Swift side thin. Use `Pigeon` when the repo already uses it (current status `(ยังไม่ได้ตรวจ)`).
10. Thai text and `intl` / ARB: strings live in `lib/l10n/app_<locale>.arb` with `l10n.yaml` (`arb-dir` · `template-arb-file` · `output-localization-file`) and `flutter: generate: true`; use `AppLocalizations.of(context)`, never a literal in a widget. Plurals and placeholders via ICU in the ARB (Thai uses only `other`). Dates and money through `intl` (`DateFormat`, `NumberFormat.currency(locale: 'th_TH')`); store UTC and `int` satang (`i18n-and-locale` for the Buddhist-year display). Add `th` to `supportedLocales` and the three `Global*Localizations.delegate`s. Check a real Thai string on screen: no clipped tone marks or tails (set `height` in the `TextStyle`, about 1.3 or more, own rule of thumb `(ยังไม่ได้ตรวจ)`) and wrapping with no spaces. Config keys here are `(ยังไม่ได้ตรวจ)` against https://docs.flutter.dev/ui/accessibility-and-localization/internationalization (page fetched 2026-12-02 did not return the l10n content).

## Check before done
- [ ] `dart format` clean, `flutter analyze` 0 issues in changed files.
- [ ] `flutter test` green for the whole suite; every new behavior has a test that was red first.
- [ ] No `!` or `late` added without a reason; no `BuildContext` used after an `await` without `mounted`.
- [ ] Every created controller or subscription is disposed.
- [ ] No secret, token or personal data in code, assets, `--dart-define` or logs.
- [ ] No hard-coded user-visible string; Thai checked on a real screen or golden.
- [ ] Confirm it really works before saying done → `ground-rules/principle-prove-it-works`; before sending, `security-gate`.

## References
- [`references/sources.md`](references/sources.md) — sources and check dates for the rules above


## reference: sources.md

# stack-flutter sources (checked 2026-12-02)

| Rule | Source | Status |
|---|---|---|
| Null safety: `?` `!` `late`, flow analysis | https://dart.dev/null-safety/understanding-null-safety | checked 2026-12-02 |
| Layers, view model per view, repositories as source of truth, no named state package | https://docs.flutter.dev/app-architecture/guide | checked 2026-12-02 |
| Built-in state options (`setState` · `ValueNotifier` · `InheritedWidget`); page names no recommended package | https://docs.flutter.dev/data-and-backend/state-mgmt/options | checked 2026-12-02 |
| `use_build_context_synchronously`, `context.mounted` | https://dart.dev/tools/linter-rules/use_build_context_synchronously | checked 2026-12-02 |
| `flutter_secure_storage` 11.2.0 · Keychain · Keystore-based · `allowBackup` · minSdk 23 | https://pub.dev/packages/flutter_secure_storage | checked 2026-12-02 (version moves; recheck) |
| Test types (unit · widget · integration) | https://docs.flutter.dev/testing/overview | checked 2026-12-02 for the types only |
| Golden flags (`--update-goldens`), `flutter test` options, `integration_test` usage | not on the page above | (ยังไม่ได้ตรวจ) |
| ARB, `l10n.yaml` keys, `flutter gen-l10n`, delegates | https://docs.flutter.dev/ui/accessibility-and-localization/internationalization | (ยังไม่ได้ตรวจ) fetch returned other content |
| `ChangeNotifier` + `ListenableBuilder` pairing, `flutter_lints` default, Pigeon status | none opened | (ยังไม่ได้ตรวจ) |
| Thai line height about 1.3 or more | own rule of thumb, not measured | (ยังไม่ได้ตรวจ) |
