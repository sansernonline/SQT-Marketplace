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
