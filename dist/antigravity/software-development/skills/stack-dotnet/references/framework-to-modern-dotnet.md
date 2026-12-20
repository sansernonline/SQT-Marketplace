# Moving off .NET Framework 4.8 · stack-dotnet

Open when a repo targets `net48` (or any `v4.x`) and the owner asks to modernise it, or asks "is it still supported". Do not start a move uninvited: it is its own task (see `SKILL.md` section 1). For the general pattern see [`architecture/references/advanced-patterns.md`](../../architecture/references/advanced-patterns.md) Pattern 8; for code with no spec see `legacy-spec-recovery`.

## Support status (checked 2026-12-18)

- .NET Framework 4.8 and 4.8.1 have no end date of their own. Each is a Windows component and follows the lifecycle of the Windows version it runs on. Source: https://learn.microsoft.com/en-us/lifecycle/faq/dotnet-framework and https://learn.microsoft.com/en-us/lifecycle/products/microsoft-net-framework (both opened 2026-12-18; the product page lists no end date for 4.8 or 4.8.1).
- So the real deadline is the Windows Server or client version under the app: look it up at https://aka.ms/lifecycle/search. For a given server, write `(รอยืนยัน · ภายนอก: end-of-support date of <Windows version>)` until you have opened it.
- .NET Framework gets security and reliability fixes only: no new language or runtime features, and new libraries drop it. That is the reason to move, not a support deadline.
- Older 4.x: 4.6.2 support ends 2027-01-12 and it is out of support after that day. The product page above shows the end as "1/13/2027 6:59:59 AM", the same one-day-later form it uses for 4.5.2 to 4.6.1, which it says "retired on April 26, 2022". A repo on those must reach 4.8 first, an in-place update.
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
