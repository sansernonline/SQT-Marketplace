# skill: context-budget

Use when a task reads large material or writes long output

# context-budget — decide before you read what enters context

> **One rule:** decide **before** you read, not regret it after. Tokens that enter context cannot be removed, except by `/clear` (drops everything) · `/compact` (shrinks to a summary) · `/rewind` (cuts back to an earlier point). Things you read in (files · PDFs · web pages · search results · command output) are the biggest source, so be most disciplined about them. If a Command-Line Interface (CLI) can do what a Model Context Protocol (MCP) tool does, use the CLI.

## Use when
- About to read something big: a folder of documents · a long PDF · several web pages · search results · a whole code project · command output that may be long.
- Starting work on a folder or project whose structure you do not know.
- Context fills unusually fast, or `/compact` triggers often.
- Setting context rules for the whole team or every project.

Not for: shorter **answers** → `human-writing/answer-shape` · work summary across sessions → `handoff` · where temp files go → `workspace-rules/temp-file-discipline` · a coding loop that must survive context loss → `spec-to-code-loop` (plugin `software-development`).

## Steps

### 2 · Before reading, choose the route
- Know the file, page and line → read only that range (item 3); several items → read them together in one message.
- Need to find where it is → bounded search (item 3).
- Must search across many items whose location you do not know → send a subagent (item 4).
- Must convert, merge or count a lot of data → write to a file and read only the summary (item 5).

If you do not know how big the thing is, check the size first: PDF pages · file count and size in a folder (`ls -l`, `du -h`) · lines (`wc -l`).

### 3 · Read only a range, and search with a boundary
3 numeric rules (use them as they are if the user's `CLAUDE.md` has no "งบ context" section): **read only a range of any file over 300 lines** · **add `--glob` to `grep`/`rg`** · **end with `| head -50`**.

| Thing | How to read it |
|---|---|
| Folder of documents | Names and sizes first, then open only files whose names match the question |
| PDF · long report | Table of contents first, then name the pages or chapters |
| Web page | Ask for only the part you need (a number, a date, one heading) |
| Code | `rg -l` to learn which file, then drill in · `-C2` context is enough |
| Session files · `.jsonl` logs | One line can be megabytes: never `cat` · `wc -l -c <file>` first · find long lines with `awk 'length>100000{print NR": "length}' <file> \| head -20` · read one field at a time with `cut -c1-2000` or `jq` |

Read the whole file when you are about to overwrite it, or it is short, or you must understand all of it to edit correctly and it is under ~300 lines.

### 4 · Send a subagent instead (the biggest saving)
A subagent has its own context: it can read 20 items and send back one paragraph.

| Use a subagent when | Do it yourself when |
|---|---|
| You expect to read over 20k tokens or over 5 files whose location you do not know (default, not measured; estimate from the step's PERT in `superuser/model-scorecard` if present), or must search across many items to answer one question | You know the files and locations, even 4–6 of them: read them together in one message, faster than a new subagent |
| Exploring an unknown folder or project · checking across many files | Editing the file already open · work that needs full detail to continue |

**Always set the format and length of the result**, or the subagent returns a long report and you save nothing. Wrong: "Take a look at these 12 contracts". Right: "Find the expiry date, penalty and renewal terms of each contract. Return a table, 1 line per contract, with file:page. Do not paste contract text. At most 15 lines." Code work: "Return a list of file:line in call order, do not paste code".

### 5 · Write to a file instead of holding it in the conversation
```bash
<command with long output> > <temp folder>/out.log 2>&1; tail -20 <temp folder>/out.log
```
Use it for text pulled from the web or PDFs · big data tables (filter or count with a script, do not read every row) · test results · logs · file conversions. Where to put these files → `workspace-rules/temp-file-discipline`. Note what you find into a file on the first pass so you do not read it again.

If it repeats on every task, let a hook filter long output before it enters context: coding example in `superuser` → `references/code-extensions.md` (the addition in plugin `software-development`).

### 6 · So the next session does not explore again
Work you return to often needs a short map that **loads automatically**: where things are · what must not be read · commands used often. General work: the section "ของอยู่ที่ไหน" in `.claude/superuser/CONTEXT.md`, at most 40 lines. Files with other names (`notes.md`) do not load themselves, so they are wasted. An outdated map is worse than none: no full file list or change history in it. Code work (project and folder `CLAUDE.md`, example maps) → `superuser` → `references/code-extensions.md`.

### 7 · Other settings that help
Turn off MCP servers and plugins you do not use · pick model and effort at the start · `/clear` when the topic changes · project `CLAUDE.md` at most 40 lines (table with reasons: [`references/settings.md`](references/settings.md)) · on Windows (Git Bash · PowerShell) see [`references/windows-shell.md`](references/windows-shell.md).

**Compact yourself at about 70%, do not wait for the system** (70% is a default, not measured). When about 70% of context is used and a step has just finished (tests pass · file saved · check passed): first update "รับงานต่อ" in `CONTEXT.md` (`handoff` item 5), then `/compact` and say what to keep (files edited · decisions · next step). The system's own compaction often hits mid-step, before anything is written down.

### 7.1 · Seams between phases
Ask in order; **the first yes is the route**, then stop:

| # | Ask | If yes |
|---|---|---|
| 1 | Does the next phase need this context as its source, and is there room left (roughly over 150k tokens · default, not measured)? | **Continue** in the same session |
| 2 | Will the next phase move to another vendor's tool, model, or repo? | **handoff**: update "รับงานต่อ" and start in the new place (`handoff` item 5) |
| 3 | Can the next phase be split off without talking to us (no user answer to wait for, no context beyond what a brief can say)? | **subagent**: send the 5-part brief |
| 4 | Can this whole context be dropped (everything needed is in files) and the new topic is unrelated? | **clear**: cannot be undone; check `notes/` and "รับงานต่อ" are complete first |
| 5 | None of the above | **compact** and say what to keep (item 7) |

Item 4 is the only one that cannot be undone: answer yes only with evidence everything is in files; if unsure, go to 5.

## Project map
- Workers read `docs/FILE-MAP.md` instead of exploring the repo.
- Generate it: `node scripts/map-folder.mjs [dir=.] [--out docs/FILE-MAP.md] [--max 400] [--stdout]`.
- It lists each file with a role line and its relative imports, then a Mermaid folder graph.
- Over `--max` files it lists folders with file counts only.
- It never copies file contents beyond the role line. Regenerate after big changes.

## Check before done
- Big things were read by range, bounded search, subagent or file, not opened whole.
- Every subagent brief said the result format and length.
- Long output went to a file with only a tail or summary read back.

## Anti-patterns
Opening the whole thing to "see what is in it" when the table of contents or `head -40` answers it · searching without a boundary (`rg` without `--glob`; opening every search link) · searching across 10 items yourself instead of a subagent · sending a subagent to read something whose location you know · letting long output in one lump · reading the same thing again because you forgot (note findings to a file) · a map file that does not load automatically · a 300-line `CLAUDE.md` · all MCP servers always on.

## References
- [`references/settings.md`](references/settings.md) — open when setting rules for a team or project
- [`references/windows-shell.md`](references/windows-shell.md) — open when working in Git Bash or PowerShell on Windows
- [`references/subagent-route-table.md`](references/subagent-route-table.md) — open when changing `hooks/core-rules.md` (size of the table every subagent gets, and its cap)
- [`references/sources.md`](references/sources.md) — sources and licences

## Squeeze logs
- Run long test or build logs through `node scripts/squeeze-log.mjs [file] [--max 100] [--context 3]` (stdin if no file) before reading them or handing them to another agent.
- It keeps the first 10 and last 20 lines, every error/fail/warn line with context, and collapses repeated lines as `(×N)`.
- The first output line says `squeeze-log: <in> → <out> lines · errors <k>`.


## reference: settings.md

# Settings that save context

Moved from `SKILL.md` item 7. Open it when you are about to advise the user on settings.

| Action | Effect |
|---|---|
| **Turn off MCP servers the task does not use**. If a CLI can do the job, use the CLI | Tool names and instructions of every server still load in every session |
| Pick the model and effort at the start of the session | Switching model mid-session loses the cache, so the whole conversation is read again (changing effort on Opus · Sonnet · Haiku 5.5 and Fable 5.1 through an Application Programming Interface (API) key or a subscription keeps the cache · through Bedrock · Agent Platform · a gateway or special setups, see the conditions at the link) · ([Claude Code: prompt caching](https://code.claude.com/docs/en/prompt-caching) · checked 21 Oct 2569 BE) |
| Fast mode — the user turns it on with `/fast` at the start of the session · the agent never turns it on | Opus only · up to 2.5 times faster text generation, but the first token is not faster · 2 times the price, and subscription users pay from usage credits, not the quota · worth it for a step that writes a long piece, not for short steps that wait on tools · turning it on mid-session pays the fast price once for the whole uncached conversation · ([Claude Code: fast mode](https://code.claude.com/docs/en/fast-mode) · [API: fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) · checked 21 Oct 2569 BE) |
| Turn off plugins unrelated to the task | The description of every skill is always in context |
| `permissions.deny` in `.claude/settings.json` for folders that should not be read | The system guards it, so you do not depend on discipline |
| `/clear` when the topic changes (costs nothing) · `/compact <what to keep>` at a rest point in the work, not when nearly full · on the wrong path → `/rewind` to an earlier point | Frees space · `/compact` while the cache is warm is cheap, but after a long pause the whole conversation is read again · `/rewind` cuts back to a point where the cache already exists |
| Project `CLAUDE.md` at most 40 lines · `~/.claude/CLAUDE.md` (used by every project) at most 60 lines — this set's own cap, stricter than the official docs, which suggest at most 200 · the one shipped in `scripts/install/CLAUDE.global.md` is 84 lines (over the cap, waiting to be cut) | Every line costs tokens in every session |


## reference: sources.md

# Sources · context-budget

- Compact yourself at about 70% (section 7): idea from strategic-compact in everything-claude-code (MIT). 70% is a default, not measured.
- Seams between phases (section 7.1): mattpocock-skills (MIT) · PHASE-BOUNDARIES · seen 2026-11-10. The 150k token line is a default, not measured.


## reference: subagent-route-table.md

# Routing table the hook sends to every subagent

Part of skill `context-budget`. Open when you change `hooks/core-rules.md` or wonder what a subagent sees at start.

## What is sent

On `SubagentStart` the hook (`superuser-hook.mjs` → `coreRules({ routeOnly: true })`) sends only the section `## Open skills before you start` of `hooks/core-rules.md`: the "task → skill" table. It sends nothing when the user's `~/.claude/CLAUDE.md` already carries the core-rules mark.

## Measured 2026-12-10 (hook of this repo, text as sent, `configDir` empty)

| Measure | Value |
|---|---|
| Characters | 2,610 |
| Bytes (UTF-8) | 2,780 |
| Words (split on spaces) | 395 |
| Lines | 20 |
| Thai characters | 56 |
| Approx tokens | about 700 (about 4 characters per token for English, about 1 per Thai character; no tokenizer was run, so treat as ±20%) |

For comparison the full core rules the lead gets are 9,499 characters (hard cap `CONTEXT_MAX` 9,500).

## Cap

The table may grow to **3,000 characters (about 800 tokens)**. A self-test case in `superuser-hook.mjs` (`กฎประจำตัว: ตาราง subagent ไม่เกินเพดาน`) fails above that. Why: every subagent pays this cost once at start, and a parallel team of 10 pays it 10 times. Over the cap → shorten rows or move detail into the skill, then re-measure; raise the cap only with a new measurement and date here.

Re-measure: `node plugins/superuser/hooks/superuser-hook.mjs --self-test` prints the case; for the numbers, import `coreRules` and print `.length` of the `routeOnly` result.


## reference: windows-shell.md

# Shell traps on Windows

Open it when working on a Windows machine through Git Bash or PowerShell · every item happened in the SQT-Marketplace repo between 2026-10-23 and 25 · kept as a reference file first; if it happens again, promote it to a skill.

| Symptom | Cause | Do this instead |
|---|---|---|
| Deleted every folder the user told you to keep (2026-10-25) | `ls` on the machine is aliased to `ls -F`, so folder names end with `/`. The keep list written as a regex matched no name, and then `rm -rf` deleted all of them · `rm` in Git Bash does not use the recycle bin | Build the list with `find <dir> -mindepth 1 -maxdepth 1 -printf '%f\n'` or `\ls -1A` · print the delete list and the keep list and compare them before running `rm` · move to `_to_delete/` instead of deleting |
| A pattern in JSON or a regex is wrong: `\b` became `\b` (2026-10-23) | Python code was sent through a heredoc in the Bash tool, and the escapes were interpreted twice | Edit the file with the Edit tool · or write the script to a file first and then run it · check the result by reading the actual value · a `\r` that became a real CR character in a .md is now caught by the SQT-Marketplace checker (2026-10-25), but a lost `\b` is still not caught |
| The validator fails with "documents do not match the real ones" though the content matches · the zip in `dist/` changes though nothing was edited (2026-10-25) | A new worktree with `core.autocrlf=true` checks files out as CRLF, but the scripts build text with LF | Scripts that compare or build files must convert CRLF to LF first (`sync-docs` · `writeZip` already do) · files that must be CRLF are declared in `.gitattributes` · check whether they really differ with `git diff --ignore-cr-at-eol --stat` |
| A plugin hook does nothing, with no error (2026-10-25) | It checks it is the main file with `fileURLToPath(import.meta.url) === process.argv[1]`, which does not match on Windows when called through `${CLAUDE_PLUGIN_ROOT}/…` | Compare with `process.argv[1].replace(/\/g, "/").endsWith("<file name>")` as in `superuser-hook.mjs` · test the hook by calling it through the real path Claude Code uses |

## Small things worth knowing

- `perl -i` or `sed -i` on a CRLF file: a regex anchored to the line end with `$` must allow for `\r` (`(\r?)$`), or the edit silently does not apply
- `cd` in Bash does not carry across commands · use a full quoted path, because folder names often contain spaces and `&`
- A `.cmd` script that ends with `pause` waits for a key · when running it from an agent, pass empty stdin (`< /dev/null`), save the output to a file, and read the end of the file


---

# skill: stack-dotnet

Use when writing or fixing C# and .NET code

# stack-dotnet — write C# that builds clean, passes tests, and avoids the usual traps

Use whenever the work touches C# code of any kind: ASP.NET Core (Web API · Model-View-Controller (MVC) · minimal API) · Entity Framework (EF) Core · ASP.NET MVC 5 on .NET Framework 4.x that is still maintained.

---

## 1 · Start: read the version first, then run the same commands every time

- Find the Software Development Kit (SDK) version in `global.json`, and the target version in `<TargetFramework>` in `*.csproj` or `Directory.Build.props`.
- Versions (last checked 2026-11-30 · source: https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core): `net10.0` is the current Long Term Support (LTS) release, supported until 2028-11-14 · `net11.0` is a Standard Term Support (STS) release · `net8.0` and `net9.0` went out of support on 2026-11-10 and get no more security patches · if a repo still targets 8 or 9, tell the owner it is unsupported and propose moving to `net10.0` as its own task; do not upgrade on your own mid-task · recheck this page before relying on it.
- If you find `net48` or `v4.x` in `<TargetFrameworkVersion>`, it is .NET Framework, so use the legacy commands below.

| Step | .NET (Core) 8+ | .NET Framework 4.x (Windows) |
|---|---|---|
| Restore packages | `dotnet restore` | `msbuild App.sln -t:restore` or `nuget restore App.sln` |
| build | `dotnet build -warnaserror` (or per the repo's policy) | `msbuild App.sln -p:Configuration=Release` |
| Run all tests | `dotnet test` | `vstest.console.exe Tests/bin/Release/App.Tests.dll` |
| Format | `dotnet format --verify-no-changes` | Per `.editorconfig` in Visual Studio |

Run a single test:

```bash
dotnet test --filter "FullyQualifiedName~OrderServiceTests.Cancel"   # VSTest (default)
dotnet test --filter-method "*Cancel_*"                               # xUnit v3 on Microsoft Testing Platform (MTP)
vstest.console.exe App.Tests.dll /TestCaseFilter:"FullyQualifiedName~Cancel"   # .NET Framework
```

- A full test run prints a long log. Append `2>&1 | tail -40` to see only the summary and the failed tests.
- If the repo sets MTP in `global.json` (`"test": { "runner": "Microsoft.Testing.Platform" }`), use the `--filter-*` form on the 2nd line.
- `msbuild` and `vstest.console.exe` live in Visual Studio or Build Tools. Open them through Developer PowerShell. A Linux machine cannot build a .NET Framework web project, so say plainly that it has not been built.

## 2 · Structure and patterns

Set this once in `Directory.Build.props` for every project in the solution:

```xml
<PropertyGroup>
  <Nullable>enable</Nullable>
  <ImplicitUsings>enable</ImplicitUsings>
  <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  <AnalysisLevel>latest-recommended</AnalysisLevel>
  <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>
</PropertyGroup>
```

- If an old repo has hundreds of warnings, do not switch on `TreatWarningsAsErrors` for the whole solution in one task. Turn it on only for new projects, and add no new warnings.
- Organise folders by feature (`Features/Orders/...`) per `code-craft`, but if the repo already uses `Controllers/ Services/`, follow the existing layout.
- Use file-scoped namespaces (`namespace App.Orders;`), make Data Transfer Objects (DTO) a `record`, and never return an EF entity straight out of an API.
- Async all the way: a method that waits on I/O takes `CancellationToken ct` and passes it down every layer to EF and `HttpClient`.
- Choose minimal API or controllers to match what the repo uses. Do not mix them within one feature.

Service lifetimes in Dependency Injection (DI):

| Lifetime | Use for | Never |
|---|---|---|
| Singleton | Stateless things · caches · `TimeProvider` | Take a Scoped service in the constructor (`DbContext` would live across requests) |
| Scoped | `DbContext` · services that use per-request data | Call it from a `BackgroundService` directly (use `IServiceScopeFactory.CreateScope()` instead) |
| Transient | Light, stateless things | Hold a resource that needs disposing and hand it to a singleton |

Use the options pattern for config values, and validate them at app start:

```csharp
builder.Services.AddOptions<SmtpOptions>()
    .BindConfiguration("Smtp")
    .ValidateDataAnnotations()
    .ValidateOnStart();
```

An outcome that is "unsuccessful but expected" (not found · duplicate · out of stock) is returned as a value (a `Result<T>` record with `IsSuccess`, `Value`, `Error`, `Code`), not thrown. Keep exceptions for what the code does not expect. Use one code → status mapping for the whole system, then emit `ProblemDetails`. If the repo already has `FluentResults` or `ErrorOr`, use that one and do not add a second record on top. Code: [`references/patterns.md`](references/patterns.md).

**4 checks for a new type**: (1) hide the internals: use a `record` whose constructor is `private` and give it a `Create` factory (2) the rules live in the type, so an invalid value cannot be built (3) validate once, in the constructor or factory (4) expose no setter: use `init` or a `readonly record struct`

## 3 · EF Core

| Topic | Do this |
|---|---|
| Read-only | `AsNoTracking()` · fetch only the columns you use with `Select(o => new OrderDto(...))` |
| N+1 | Never loop and query inside the loop. Use `Include` or a projection. If you `Include` several collections, add `AsSplitQuery()` |
| Update or delete many rows | Use `ExecuteUpdateAsync` / `ExecuteDeleteAsync`, do not load and edit one by one, but note these commands bypass the change tracker |
| migration | Read the SQL every time: `dotnet ef migrations script --idempotent -o migrate.sql` |
| production | Never `EnsureCreated()`, and never `Database.Migrate()` at app start when several instances start together. Run the script at deploy time instead |
| Concurrent edits | Use `[Timestamp] byte[] RowVersion` (SQL Server) or `IsConcurrencyToken()`, then catch `DbUpdateConcurrencyException` to tell the user |
| Time | Always store UTC, and PostgreSQL (Npgsql) requires `DateTimeKind.Utc` for `timestamptz` |

Look at the SQL EF really generates before handing over:

```csharp
var sql = db.Orders.Where(o => o.Status == Status.Open).ToQueryString();
// or in Development
options.LogTo(Console.WriteLine, LogLevel.Information).EnableSensitiveDataLogging();
```

Use `EnableSensitiveDataLogging` on dev machines only. For schema and indexes, follow `database-design`.

## 4 · Common traps

| Trap | What happens | Do this instead |
|---|---|---|
| `async void` | An exception crashes the process and cannot be caught | Use `async Task`, except for UI event handlers |
| `.Result` · `.Wait()` · `GetAwaiter().GetResult()` | MVC 5 deadlocks · Core eats threads until the app slows | Use `async Task<ActionResult>` all the way, and `ConfigureAwait(false)` in libraries |
| `new HttpClient()` every time | Sockets run out and DNS never refreshes | Use `IHttpClientFactory` or a typed client; on .NET Framework use `static readonly HttpClient` |
| Forgetting to dispose | Connections and files stay open | `using var` · `await using` for `IAsyncDisposable` |
| Building SQL by string concatenation | SQL injection | LINQ · `FromSql($"...{id}")` (it parameterises for you) · Dapper with `new { id }` · never `FromSqlRaw` with a string you built |
| Parsing or formatting with the machine's culture | A `th-TH` machine uses the Buddhist calendar, so the year comes out as 2569 and parsing "2026-01-05" gives a year wrong by 543 | Store and parse with `CultureInfo.InvariantCulture` · show Buddhist Era years only when displaying, per `i18n-and-locale` |
| Money as `double` | 0.1 + 0.2 ≠ 0.3 | Use `decimal` and state the column as `decimal(18,2)` explicitly |
| `DateTime.Now` | Cannot be tested, and time drifts with the server | Use `TimeProvider` through DI and `FakeTimeProvider` in tests |
| Thai time | The server runs in UTC | `TimeZoneInfo.FindSystemTimeZoneById("Asia/Bangkok")`; on .NET Framework on Windows use `"SE Asia Standard Time"` |
| An array or string ≥ 85,000 bytes | Lands on the Large Object Heap (LOH) and burdens the memory garbage collector (GC) | Stream the data · `ArrayPool<T>` · `IAsyncEnumerable<T>` for long lists |
| `$"..."` in a log call | Cannot search by field, and builds the string even when the log level is off | Message template: `log.LogInformation("Order {OrderId} paid", id)`; for other formats see `errors-and-logs` |

For where to catch exceptions and how to retry, see `errors-and-logs`. In ASP.NET Core, use `IExceptionHandler` + `AddProblemDetails()` in one place.

## 5 · Tests

- Use the framework the repo already has. For a new project use xUnit (v3 for .NET 8+), per `test-automation`.
- FluentAssertions from v8 onward needs a paid licence for commercial use, while v7 is still free (Apache 2.0). In a new project use xUnit's asserts or AwesomeAssertions (a free fork). If the repo already uses v8, ask the owner about the licence.
- Test names: `Method_Condition_Result`, for example `Cancel_WhenAlreadyShipped_Throws`
- For new logic or a bug, write a failing test first, then fix it until green, and a bug needs a test that reproduces the real symptom.
- Test a whole API path with `WebApplicationFactory<Program>`. If the test cannot see `Program`, add `public partial class Program;`.
- For a real database use Testcontainers (`Testcontainers.MsSql` · `Testcontainers.PostgreSql`). Never use EF InMemory in place of a real database, because it does not check constraints and translates SQL differently.

For the full xUnit setup and a `WebApplicationFactory` example, see [`test-automation/references/per-stack.md`](../test-automation/references/per-stack.md#net--xunit)

## 6 · .NET-specific security

| Topic | ASP.NET Core | MVC 5 (.NET Framework) |
|---|---|---|
| Cross-Site Request Forgery (CSRF) | For MVC add `AutoValidateAntiforgeryToken` as a global filter; Razor Pages check it themselves | `@Html.AntiForgeryToken()` + `[ValidateAntiForgeryToken]` on every POST |
| Login required by default | Set `FallbackPolicy` to `RequireAuthenticatedUser()`, then add `[AllowAnonymous]` one place at a time on pages open to everyone | `GlobalFilters.Filters.Add(new AuthorizeAttribute())` |
| Extra fields posted (over-posting) | Bind into a DTO that holds only the editable fields | Use a separate view model, never bind the entity directly |
| Output | Razor encodes for you, but never use `Html.Raw` on user data | The same, and beware `MvcHtmlString` |
| Data Protection keys | With several instances or containers, keep the keys in one shared place (`PersistKeysToDbContext` or a file share), or cookies break on every restart | The same `machineKey` in `web.config` on every machine |
| secret | dev: `dotnet user-secrets set "Db:Password" "..."` · prod: environment variable or secret store | Keep a separate `web.config` transform and never commit real values |

- A committed `appsettings.json` or `web.config` must not hold passwords, real connection strings or API keys. For storing secrets, see `web-service-essentials`.
- For input validation · uploads · encryption, see `security-gate`.

## 7 · Check before sending

- [ ] `dotnet build -warnaserror` gives 0 warnings (or, in an old repo, adds no warnings over before)
- [ ] `dotnet test` all pass, and the report says how many passed out of how many (long output → `> _to_delete/test.txt 2>&1`, then `tail -20`)
- [ ] `dotnet format --verify-no-changes` finds nothing to fix
- [ ] New behaviour has a test that was red before the fix
- [ ] No new `.Result` · `.Wait()` · `async void`: `grep -rnE "\.Result\b|\.Wait\(\)|async void" --include=*.cs`
- [ ] For any query you changed, you looked at the real SQL and there is no N+1
- [ ] The migration has an `--idempotent` script, you read it, and it has no unintended `DROP`
- [ ] If you cannot build .NET Framework on this machine, write in the report that it was not built. Do not say it passed.

## References

- [`references/patterns.md`](references/patterns.md) — open when writing a `Result<T>` or a validated value type (Thai national ID example, not compiled)
- [`references/desktop-wpf-winui.md`](references/desktop-wpf-winui.md) — open for a WPF or WinUI 3 app: MVVM, dispatcher and threading, hand-off to packaging
- [`references/framework-to-modern-dotnet.md`](references/framework-to-modern-dotnet.md) — open when a repo is on .NET Framework 4.x and the owner asks about support status or moving to modern .NET


## reference: desktop-wpf-winui.md

# WPF and WinUI 3 app code · stack-dotnet

Open when writing or fixing code in a Windows Presentation Foundation (WPF) or WinUI 3 app. Screen look and layout: `ui-craft/parts/windows-app-design/`. Packaging, signing, updates: [`cicd-and-release/references/windows-packaging.md`](../../cicd-and-release/references/windows-packaging.md). Not built or run on Windows when written (2026-12-10): say "not built" in your report for anything you did not run. WinForms is out of scope here.

## Pick one: read the project file first

| Look for | Means | Rule |
|---|---|---|
| `<UseWPF>true</UseWPF>` · `net8.0-windows` or newer | WPF on modern .NET | Keep it. Do not move to WinUI 3 on your own: that is a rewrite of every view |
| `<TargetFramework>net48</TargetFramework>` · `App.config` | WPF on .NET Framework | Maintained as is; a move is its own task: [`framework-to-modern-dotnet.md`](framework-to-modern-dotnet.md) |
| `<UseWinUI>true</UseWinUI>` · `Microsoft.WindowsAppSDK` package | WinUI 3 (Windows App SDK) | Packaged (MSIX) or unpackaged; the choice changes APIs such as notifications and file access |
| New app, no constraint | Ask which one the owner needs; default WPF for line-of-business, WinUI 3 for a modern-look app | Write the choice and the reason in the plan (`architecture` ADR if it is a team call) |

## MVVM (Model-View-ViewModel)

- View (XAML) binds to a ViewModel; the ViewModel knows nothing about controls, windows or dialogs. Code-behind holds only view work (focus, animation).
- Use `CommunityToolkit.Mvvm` unless the repo has another: `[ObservableProperty]` for properties, `[RelayCommand]` for commands (async methods become `AsyncRelayCommand` and disable the button while running).
- Open a dialog or navigate through an interface (`IDialogService`, `INavigationService`) registered in DI, so a ViewModel can be unit tested without a window.
- Compiled bindings `{x:Bind}` (WinUI 3) are checked at build time and are one-time by default: add `Mode=OneWay` or `TwoWay` when the value changes. WPF `{Binding}` fails silently: watch the Output window for `BindingExpression path error`.
- Lists shown in the UI use `ObservableCollection<T>`; replacing the whole list needs a property-changed notification.

## Threading and the dispatcher

| Rule | Why |
|---|---|
| Controls and bound collections are touched only on the UI thread | Other threads throw `InvalidOperationException` (WPF) or a `COMException` (WinUI 3) |
| `await` on the UI thread comes back to the UI thread; keep the default context there | `ConfigureAwait(false)` inside a ViewModel moves the next line off the UI thread |
| Work that takes more than about 50 ms goes through `await Task.Run(...)` with a `CancellationToken` | A frozen window is the most reported desktop bug |
| From a background thread: WPF `Application.Current.Dispatcher.InvokeAsync(...)` · WinUI 3 `DispatcherQueue.TryEnqueue(...)` (take the queue from the window or page, not from `Window.Current`, which does not exist in WinUI 3) | The two frameworks use different types |
| Never `.Result` or `.Wait()` on the UI thread | Deadlock; same trap as section 4 of `SKILL.md` |
| `async void` only for event handlers | A command should be `async Task` through `[RelayCommand]` |

Progress and results from a background job: `IProgress<T>` created on the UI thread posts back by itself.

## Lifecycle and leaks

- Use the generic host (`Host.CreateApplicationBuilder`) for DI, options and logging; register windows and ViewModels there. Dispose subscriptions when a view closes.
- A long-lived object holding an event handler to a short-lived view keeps the view in memory: unsubscribe, or use `WeakReferenceMessenger` from the toolkit.
- Settings and files go in `%LocalAppData%\<AppName>`, never beside the exe (a packaged app's install folder is read-only).

## Tests

- ViewModels and services: plain xUnit, no UI. Fake the dispatcher behind an interface if the ViewModel needs it.
- Screens: UI Automation (`AutomationId` on controls) with FlaUI or WinAppDriver; the same ids serve accessibility, see `ui-craft`.

## Before sending

- [ ] No `.Result`, `.Wait()`, or UI access from `Task.Run` (grep `Task.Run` blocks for control names)
- [ ] The window stays responsive during the longest action, cancel works
- [ ] ViewModel has a test that needs no window
- [ ] Not built on Windows here? The report says so


## reference: framework-to-modern-dotnet.md

# Moving off .NET Framework 4.8 · stack-dotnet

Open when a repo targets `net48` (or any `v4.x`) and the owner asks to modernise it, or asks "is it still supported". Do not start a move uninvited: it is its own task (see `SKILL.md` section 1). For the general pattern see [`architecture/references/advanced-patterns.md`](../../architecture/references/advanced-patterns.md) Pattern 8; for code with no spec see `legacy-spec-recovery`.

## Support status (checked 2026-12-10)

- .NET Framework 4.8 and 4.8.1 have no end date of their own. Each is a Windows component and follows the lifecycle of the Windows version it runs on. Source: https://learn.microsoft.com/en-us/lifecycle/faq/dotnet-framework and https://learn.microsoft.com/en-us/lifecycle/products/microsoft-net-framework (both opened 2026-12-10; the product page lists no end date for 4.8 or 4.8.1).
- So the real deadline is the Windows Server or client version under the app: look it up at https://aka.ms/lifecycle/search. For a given server, write `(รอยืนยัน · ภายนอก: end-of-support date of <Windows version>)` until you have opened it.
- .NET Framework gets security and reliability fixes only: no new language or runtime features, and new libraries drop it. That is the reason to move, not a support deadline.
- Older 4.x: 4.6.2 ends 2027-01-13 (product page above); 4.5.2 to 4.6.1 ended 2022-04-26. A repo on those must reach 4.8 first, an in-place update.
- Re-open both pages before quoting these lines to anyone.

## Is it worth moving? Decide with the owner's facts

| Condition | Lean |
|---|---|
| App is stable, rarely changed, runs on a supported Windows | Stay on 4.8; move only the parts you change |
| You need a library that dropped .NET Framework, containers, Linux hosting, or faster builds | Move |
| Depends on Web Forms, WCF server, `System.Web` heavily, or Windows-only COM | Move in slices; some parts need a rewrite (see traps) |
| The Windows version under it nears end of support | Move, or upgrade the OS and stay |

## Steps

1. **Inventory.** List projects, target versions, NuGet packages, and what each uses (`System.Web`, WCF, `app.config`, COM, GAC). Get an incompatibility report from the tooling below (analysis only). Nothing changed yet.
2. **Make it testable.** Add tests around the paths you will move (characterisation tests: record what it does now). No tests, no move.
3. **Lift shared code.** Convert class libraries to SDK-style `.csproj` and multi-target `net48;net10.0` (or `netstandard2.0` where a library must serve both). Libraries move first because both worlds can use them.
4. **Move the edge, slice by slice (strangler fig).**
   - ASP.NET MVC 5 / Web API: put an ASP.NET Core app in front, using YARP or the incremental migration support (`System.Web` adapters); the new app serves migrated routes and forwards the rest to the old one. Move one feature at a time, with its tests.
   - WPF / WinForms: upgrade the project in place or side by side; UI code mostly carries over, see [`desktop-wpf-winui.md`](desktop-wpf-winui.md).
   - Services (WCF): replace by an HTTP API or gRPC; CoreWCF only when clients cannot change.
5. **Cut over.** Route 100 percent of a slice, watch error rate for an agreed period, then delete the old slice. Keep a way back (flag or proxy rule) until then.
6. **Retire the old app** when no route points to it; remove `net48` targets.

## Tooling (checked 2026-12-10)

- .NET Upgrade Assistant is **officially deprecated**; Microsoft points to the GitHub Copilot modernization chat agent in Visual Studio 2026 or Visual Studio 2022 17.14.16 or later. Source: https://learn.microsoft.com/en-us/dotnet/core/porting/upgrade-assistant-overview (updated 2026-11-30, opened 2026-12-10). It lists in-place, side-by-side and side-by-side incremental modes for ASP.NET, WPF, WinForms and class libraries.
- Treat any tool output as a draft: build, run the tests, and read the diff. A tool run is not a migration.
- Not run on a real solution when this was written: say "not tried" for steps you did not execute.

## Traps

| Trap | Do this |
|---|---|
| `System.Web`, `HttpContext.Current`, `Global.asax`, `web.config` modules | No equivalent in ASP.NET Core: rebuild as middleware and `IOptions`; use the `System.Web` adapters only as a bridge |
| `Newtonsoft.Json` behaviour differences, `DateTime` defaults | Keep Newtonsoft during the move if outputs must not change; test serialised output |
| Entity Framework 6 | EF Core differs (lazy loading, some mappings); move per feature, compare generated SQL |
| Packages with no modern version | Find a maintained alternative or wrap it behind an interface; do not leave a hidden `net48` dependency |
| Big-bang rewrite | Avoid; it ships nothing for months. Slices ship each time |
| Session or auth cookies shared by old and new apps | Share the data protection keys and cookie name, or users are logged out at every switch |


## reference: patterns.md

# C# patterns · stack-dotnet

## Result<T> for expected failures

```csharp
public sealed record Result<T>(bool IsSuccess, T? Value, string? Error, string? Code)
{
    public static Result<T> Ok(T value) => new(true, value, null, null);
    public static Result<T> Fail(string error, string? code = null) => new(false, default, error, code);
}

// service
return stock < qty ? Result<Order>.Fail("สต็อกไม่พอ", "OUT_OF_STOCK") : Result<Order>.Ok(order);

// endpoint — one code → status mapping for the whole system, then emit ProblemDetails
return r.IsSuccess ? Results.Ok(r.Value) : Results.Problem(r.Error, statusCode: r.Code switch { "NOT_FOUND" => 404, "OUT_OF_STOCK" => 409, _ => 400 });
```

## Value type with private constructor (Thai national ID)

```csharp
// Thai national ID: 13 digits + check digit · money in satang (long), never double
public readonly record struct ThaiNationalId
{
    public string Value { get; }
    private ThaiNationalId(string v) => Value = v;
    public static ThaiNationalId? Create(string s)
    {
        if (s.Length != 13 || !s.All(char.IsAsciiDigit)) return null;
        var sum = s.Take(12).Select((c, i) => (c - '0') * (13 - i)).Sum();
        return (11 - sum % 11) % 10 == s[12] - '0' ? new ThaiNationalId(s) : null;
    }
}
```
(This C# example has not been compiled · the check-digit formula is the same as in the TypeScript example that has been run)


---

# skill: stack-typescript

Use when writing or reviewing TypeScript code

# stack-typescript — TypeScript the team can read easily and that is hard to break

> **One rule:** let the compiler catch bugs instead of people. `tsc` passing with 0 errors does not mean done, but failing means not started.

## Use when
- Writing or reviewing TypeScript in a Node backend (Express · Fastify · NestJS), Angular, or React/Vite code.

Not for: least code → `code-craft` · names and layout → `code-craft` · types and data shape before writing → `code-craft` · browser tests → `test-automation` · screens and tokens → `ui-craft` part `web-app-design`

## Steps
1. Look at the repo before the first command. Use the package manager its lockfile shows (`package-lock.json` · `pnpm-lock.yaml` · `yarn.lock`), never 2 lockfiles. Follow `.nvmrc` or `engines` for Node; if absent use the latest Long Term Support (LTS), re-checking https://nodejs.org/en/about/previous-releases first (dated notes: `references/sources.md`). Follow the existing module system (`"type"` · `tsconfig` `module`), never mix ESM and CJS. Use an existing `package.json` script before guessing a command.
2. Install and verify with the repo's commands: `npm ci` (pnpm `install --frozen-lockfile` · yarn `install --immutable`) · `npx tsc --noEmit` · `npm run lint && npm test && npm run build 2>&1 | tail -40` · one test: `npx vitest run <file> -t "<name>"`. Angular: `ng test --include=...` and check the bundle size at the end of `ng build`. `npm install <pkg>` changes the lockfile, so commit it in the same round.
3. Write strict TypeScript. Instead of `any` use `unknown` then narrow (`typeof` · `in` · a type guard). Instead of `value!` to silence an error, check `if (!value) throw …` or fix the source type. Instead of `as Order` on outside data, parse with zod (or the repo's library). Instead of several booleans for a state, use a discriminated union. Instead of `const x: Config = {...}` that loses the literal, use `satisfies Config`.
4. Set `tsconfig` `"strict": true` · `noUncheckedIndexedAccess` · `noImplicitOverride`. If an old repo has strict off, turn it on one folder at a time, not for the whole repo in one task. For `enum` vs string union follow the repo; a new repo uses `as const` + union. Keep API types shared by frontend and backend in one place.
5. For types standing for a national ID number, an amount of money or a document number, apply 4 checks: hide the internals (one `parse` function creates values) · put the rules in the type (a rule-breaking value cannot be created) · validate once at the entrance · expose nothing mutable (`readonly` fields, never return an internal array). Examples: `references/examples.md`.
6. Node backend: turn on `@typescript-eslint/no-floating-promises` and `no-misused-promises`; every `async` is `await`ed or has a `.catch` that does something real. Express 4 does not forward `async` handler errors: use Express 5 or wrap (Fastify and NestJS handle it). Parse `process.env` with a schema once at startup and refuse to start on a bad value (`web-service-essentials`). Shut down cleanly: on `SIGTERM` stop accepting requests → wait for pending → close the DB pool, with a force-exit timer (code in `references/examples.md`). Use `stream.pipeline` for large files, never `readFile` them whole. No `fs.*Sync` · heavy `crypto.*Sync` · big loops in a request path. Use parameterized queries (`$1` · `?`) or an ORM, never string-concatenated SQL. Use structured logs per `errors-and-logs`, no `console.log` in a server.
7. Angular: standalone components · `inject()` · `signal`/`computed`/`input()`/`output()` · `OnPush` · `@if`/`@for (x of xs; track x.id)` · lazy routes · `async` pipe/`toSignal`/`takeUntilDestroyed()`. No new NgModule, no `*ngIf`/`*ngFor`, no `BehaviorSubject` state inside a component, no `subscribe` without unsubscribing. Keep logic in `computed`, never call a heavy function in a binding. Never use `DomSanitizer.bypassSecurityTrust*` on user data (if truly needed, comment why it is safe). In an old repo (v14–19) follow its style and do not migrate inside a feature task; propose migration separately. Full table, React/Vite notes and v22 facts: `references/angular.md`. For speed work on a React or Next.js repo read Vercel `react-best-practices` live (link in `references/angular.md`); on a conflict with step 3, follow this skill.
8. Avoid the common traps (time zone: store ISO 8601 UTC · money: integer satang · `===` · no shared-object mutation · cancel subscriptions · narrow imports · `Intl.Collator('th')` for Thai sorting · schema-parse `JSON.parse` at the edge): `references/traps.md`.
9. Test with the framework the repo has (Vitest and Angular examples: [`test-automation/references/per-stack.md`](../test-automation/references/per-stack.md#node--typescript--vitest)). HTTP API: `supertest` (Express · NestJS) or `fastify.inject()`, no real port. Angular v21+ CLI uses Vitest, not Karma. For new logic or a bug fix, write a red test first, then fix to green. A snapshot alone is not a test; assert the values that matter. Read a signal directly (`component.unpaid()`); skip `fakeAsync` if nothing is really async.
10. Security: before installing a new package check spelling (typosquat) · download count · maintainer · latest release date, and for an internal scope set the registry in `.npmrc`. Run `npm audit --omit=dev`; commit the lockfile and use `npm ci` in CI. Never use `innerHTML` · `[innerHTML]` · `dangerouslySetInnerHTML` with user data. Cookie login sets `HttpOnly` · `Secure` · `SameSite` and guards against Cross-Site Request Forgery (CSRF: token or `withXsrfConfiguration`). Cross-Origin Resource Sharing (CORS): list origins one by one, never `*` with `credentials`. No secrets in the frontend (`environment.ts` and `VITE_*` are readable by everyone). Security headers: `helmet` · `@fastify/helmet`.

## Check before done
- `tsc --noEmit` 0 errors · lint 0 warnings in the changed files
- The whole test suite passes, and new behaviour has a test that was red before the fix
- No `any` · `as` on external data · new `!` in the diff
- No floating promise and no subscription left uncancelled
- Frontend: bundle size compared before and after; if it grew more than 20 KB (gzip), give the reason in the report
- If the lockfile changed, the new packages were checked per step 10

## References
- [`references/examples.md`](references/examples.md) — open for zod/union code, the branded ID type and the shutdown handler
- [`references/angular.md`](references/angular.md) — open for an Angular or React/Vite task (full do/do-not table, v22 facts)
- [`references/browser-extension-mv3.md`](references/browser-extension-mv3.md) — open for a Chrome extension (service worker lifetime, permissions, store review)
- [`references/traps.md`](references/traps.md) — open when touching dates, money, equality, shared state, imports or sorting
- [`references/sources.md`](references/sources.md) — dated sources (Node LTS status to re-check)
- Also: `security-gate` · `errors-and-logs` · `i18n-and-locale` (Thai dates, Buddhist Era)


## reference: angular.md

# Angular and React notes · stack-typescript

Open when the repo is Angular (or React/Vite/Next.js) and you write or review components, state, forms, HTTP or routes.

The latest is v22 (released 3 Jun 2026 · source: https://angular.dev/reference/releases · checked 22 Oct 2026): new apps are zoneless and `OnPush` is the default, and Signal Forms are production-ready (these last 3 points (รอยืนยัน) — the source page does not state them; check the v22 release notes before citing).

| Topic | Do this | Do not |
|---|---|---|
| component | standalone · `inject()` | create a new NgModule |
| state | `signal` · `computed` · `input()` · `output()` | `BehaviorSubject` for state inside a component |
| change detection | `OnPush` (default in v22) | `Default`/`Eager` without a reason |
| template | `@if` · `@for (x of xs; track x.id)` · `@switch` | `*ngIf` · `*ngFor` (deprecated since v20) |
| form | Signal Forms (v22); an existing repo uses typed reactive forms | `UntypedFormGroup` |
| HTTP | `HttpClient` + functional interceptor (`withInterceptors`) | add the token header one place at a time |
| subscription | `async` pipe · `toSignal` · `takeUntilDestroyed()` | `subscribe` and never unsubscribe |
| route | lazy `loadComponent` · `loadChildren` | import every page in the root route |

- Move logic out of templates into `computed` so a template only displays, and never call a heavy function in a binding.
- Never use `DomSanitizer.bypassSecurityTrust*` on data sent by users. If it is truly needed, comment why it is safe.
- **Old repo (v14–19)**: write in the style the repo already uses, use new features only where that version supports them, and do not migrate the whole repo inside a feature task. If you want to migrate, propose it as a separate task, then use `ng generate @angular/core:control-flow` and Angular's other schematics.
- React or Vite: keep state in the component first · `useEffect` needs a cleanup · list keys are ids, not indexes · client-side env may use only `VITE_*`, and treat it as visible to everyone.
- For a React or Next.js repo where speed must be chased (repeated renders · bundle · waterfall data fetching), pull the rules from Vercel `react-best-practices` and read them live while working: https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices — a link only, no rules copied here, because that repo's licence has not been checked (checked 23 Oct 2026) · a rule that conflicts with item 2 of this skill (strict TS): follow ours.

```ts
export class OrderList {
  private orders = toSignal(inject(OrderApi).list(), { initialValue: [] });
  readonly unpaid = computed(() => this.orders().filter(o => o.status === 'unpaid'));
}
// <ul>@for (o of unpaid(); track o.id) { <li>{{ o.id }}</li> } @empty { <li>ไม่มีรายการค้างจ่าย</li> }</ul>
```


## reference: browser-extension-mv3.md

# Browser extensions — Manifest V3 (Chrome and Chromium browsers)

Use when: building, fixing or submitting a browser extension in TypeScript. Other browsers differ (Firefox and Safari have their own manifest and store rules); this file covers Chrome. Normal TypeScript rules stay in `SKILL.md`.

Facts below checked 2026-12-10 against developer.chrome.com. They change, so reopen the page before a submission.

## 1 · Shape

| Part | Role | Trap |
|---|---|---|
| `manifest.json` (`"manifest_version": 3`) | Declares everything | Type it once and validate it in the build, not by eye |
| Service worker (`background.service_worker`) | Event handler, no DOM, no `window` | Dies when idle; no `localStorage` |
| Content script | Runs in the page, isolated world | Sees the page DOM, not the page's JS variables |
| Popup / options page | Normal HTML + TS | Closes when focus leaves; save state at once |
| Offscreen document | The DOM or audio the worker cannot have | One reason per document; create on demand |

Use a bundler (Vite · esbuild · WXT or similar) with `@types/chrome` and one `tsconfig`; the output must contain every script, because remote scripts are not allowed (section 4).

## 2 · Service worker lifetime

Chrome usually stops the worker after 30 seconds without events or extension API calls. One event or API call that runs over 5 minutes, or a `fetch()` whose response takes over 30 seconds, is cut off. A WebSocket (Chrome 116+) or message traffic on a long-lived port (Chrome 114+) keeps it alive; do not build on tricks.

- Register every listener at the top level, synchronously (`chrome.runtime.onInstalled`, `onMessage`, `alarms.onAlarm`, `action.onClicked`); a listener added inside a callback or after `await` can miss the event that woke the worker.
- Keep no state in globals. Use `chrome.storage.session` (cleared on browser close) or `chrome.storage.local` (kept); both store JSON. For big data use IndexedDB.
- Use `chrome.alarms` for timers, not `setTimeout` or `setInterval` beyond a few seconds.
- A message handler that answers later must `return true` (or return a promise) and the sender must handle "no receiver" errors.
- Test by stopping the worker in `chrome://extensions` (service worker link → DevTools → stop) and repeating the action.

## 3 · Permissions

- `permissions`, `host_permissions`: asked at install; adding one later can disable the extension until the user accepts.
- `optional_permissions`, `optional_host_permissions`: asked at runtime with `chrome.permissions.request`, called from a user action (click). The page checked does not state the user-gesture rule; test it. `(รอยืนยัน · ภายนอก: กฎ user gesture ของ permissions.request)`
- Ask for the least: a named host beats `<all_urls>`; prefer `activeTab` when the user clicks the extension to act on the current tab (verify its scope on the Chrome page before relying on it).
- Do not request what the code does not use; reviewers check that each permission is needed.
- Content Security Policy: no inline script, no `eval`, no `new Function`. Keep the default.

## 4 · Store review

- All logic must be in the submitted package. Forbidden: script tags loading outside code, `eval` of fetched strings, an interpreter for remote commands. Allowed: fetching data, images, a remote config or feature toggle whose logic is already in the package, syncing account data.
- Obfuscation is not allowed; minifying is fine. Keep source maps out of the package, in your repo.
- Review is usually a few days, sometimes weeks; over three weeks pending → contact developer support. Slower for: new developer or extension, dangerous or broad host permissions, big code changes, hard-to-read code.
- Prepare before submitting: a one-sentence single purpose · a plain reason for each permission · a privacy policy if you handle user data · screenshots. Policy details (single purpose, Limited Use of user data) sit on the developer program policies pages. `(รอยืนยัน · ภายนอก: เปิดหน้า Developer Program Policies แล้วตรวจข้อ single purpose และ user data)`
- Publishing and the developer account are owner-only actions: prepare the package and listing text, mark "รออนุมัติ".

## 5 · Check before done

- `tsc --noEmit` 0 errors; build output loads unpacked in Chrome with 0 errors on `chrome://extensions`.
- The main flow still works after stopping the service worker once.
- `manifest.json` lists no permission the code does not use; no remote code, no `eval`.
- Packed zip contains no source maps, `.env`, or test fixtures.

## Sources (checked 2026-12-10)
- https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle
- https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions
- https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements
- https://developer.chrome.com/docs/webstore/review-process


## reference: examples.md

# Code examples and new-type checks · stack-typescript

Open when writing a zod parse, a discriminated union, a branded type for IDs or money, or the graceful-shutdown handler.

## Parse and union

```ts
const Order = z.object({ id: z.uuid(), totalSatang: z.number().int().nonnegative() });
type Order = z.infer<typeof Order>;

type PayResult =
  | { status: 'paid'; receiptId: string }
  | { status: 'failed'; reason: 'declined' | 'timeout' };
// switch (r.status) ครบทุกกรณี · default: const _never: never = r;
```

**4 new-type checks** (idea from the type-design-analyzer of pr-review-toolkit · claude-plugins-official · Apache-2.0 · viewed 2026-11-10). Apply them to types that stand for a national ID number, an amount of money, a document number:

1. **Hide the internals** — users of the type create a value in only one way (a `parse` function) and never edit fields directly.
2. **The rules live in the type** — a value that breaks the rules cannot be created; the rules are not written only in a document.
3. **Check at the entrance** — validate once at creation, and then the whole system can trust the type.
4. **Expose nothing mutable** — `readonly` on every field, and never return an internal array for others to change.

```ts
type ThaiNationalId = string & { readonly __brand: 'ThaiNationalId' };  // 13 หลัก + ตรวจเลขท้าย
const checkDigit = (d: string) => (11 - (d.slice(0, 12).split('').reduce((s, c, i) => s + Number(c) * (13 - i), 0) % 11)) % 10;
const parseNationalId = (s: string): ThaiNationalId | null =>
  /^\d{13}$/.test(s) && checkDigit(s) === Number(s[12]) ? (s as ThaiNationalId) : null;
// จำนวนเงินเก็บเป็นสตางค์ (number เต็ม) ไม่ใช้ float · ตัวอย่างเลข 1234567890121 สร้างขึ้นเอง ไม่ใช่เลขของใคร
```

## Graceful shutdown

```ts
const server = app.listen(port);
process.on('SIGTERM', () => {
  server.close(async () => { await db.end(); process.exit(0); });
  setTimeout(() => process.exit(1), 10_000).unref();
});
```


## reference: sources.md

# Sources · stack-typescript

- Node LTS · https://nodejs.org/en/about/previous-releases · last checked 2026-10-14: LTS is 24 and 22 · 26 is still Current, so do not use it in production until this page lists it as LTS · the next one to expire is 22 (2027-04-30 (รอยืนยัน)) · re-check this page before use · Node 26 will probably become LTS in late Oct 2026 (รอยืนยัน); re-check this line right after that date
- Angular releases · https://angular.dev/reference/releases · checked 22 Oct 2026 (v22 released 3 Jun 2026)
- 4 new-type checks · idea from the type-design-analyzer of pr-review-toolkit · claude-plugins-official · Apache-2.0 · viewed 2026-11-10
- Vercel react-best-practices · https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices · licence not checked (checked 23 Oct 2026) · link only, no rules copied


## reference: traps.md

# Common traps · stack-typescript

Open when the code touches dates and time zones, money, equality, shared objects, subscriptions, large imports, sorting Thai names or JSON parsing.

| Trap | Symptom | Do this |
|---|---|---|
| time and time zone | the date goes back 1 day between 00:00–06:59 Thai time | store and send ISO 8601 in UTC, then display with `Intl.DateTimeFormat('th-TH', { timeZone: 'Asia/Bangkok' })`; for the Buddhist Era year see `i18n-and-locale` |
| money | `0.1 + 0.2 !== 0.3` | store as satang (integer); for tax or currency conversion use the decimal library the repo uses |
| `==` | `'0' == false` is true | always use `===` and turn on eslint `eqeqeq` |
| mutating a shared object | values change by themselves across pages | create a new one with spread · `structuredClone` · `readonly` in the type |
| memory leak | RAM keeps growing | cancel subscriptions · `removeEventListener` · `clearInterval`, and caches need a cap |
| big imports | bundle bloats by hundreds of KB | `import { debounce } from 'lodash-es'`, not all of lodash, and check the bundle after the build |
| sorting Thai names | leading vowels sort wrong | use `new Intl.Collator('th').compare`, not bare `localeCompare` |
| `JSON.parse` without checks | crash deep in the code | parse with a schema at the system edge (item 2) |
