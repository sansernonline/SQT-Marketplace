# Energy, idle and disk budget — an app that costs almost nothing when nobody uses it

> An app is idle far longer than it is busy, so what it does while idle decides the battery, the fan, the RAM left for other programs and the server bill. `light-on-ram-and-cpu.md` covers the code patterns; this page covers the budget, the platform switches and the proof.

Contents: 1 Budget · 2 Pick the light shape · 3 Rules for every app · 4 Switches per platform · 5 Disk · 6 Prove it · 7 Limits

## 1 · Write the budget before building

Put one table in the spec (`docs/`), and check it again before saying done. The numbers below are example starting values chosen by this skill, not an official limit: change them to fit the product and the weakest machine it must run on.

| Item | Example start value | Measured with |
|---|---|---|
| CPU while idle (window open, nobody touching it; hidden or in the tray) | under 1% of one core, over 60 s | `performance-profiling/scripts/idle-check.mjs` |
| RAM while idle, all processes of the app together | a number you set per product: write it down | the same script |
| RAM after 30 minutes or 100 repeats of the main job | flat: back near the idle number | the same script, twice |
| Wake-ups: timers and polls that run while idle | 0, or each one listed with its reason and interval | search the code for timers |
| Disk growth per month of normal use (logs, cache, database, old versions) | a ceiling for each | folder size before and after |
| Network while idle | 0 requests, or each one listed | developer tools or a proxy |

## 2 · Pick the light shape first

The shape costs more than any later tuning, so compare on it when choosing the stack (`architecture` step 3):

1. One process before several. A second service, broker or cache server must earn its idle RAM with a measured need: SQLite or the database already there before Redis, an in-process queue before a broker.
2. For a desktop app, the platform's own UI or the web view already on the machine before a bundled browser. Electron runs a main process plus a renderer per window ([process model](https://www.electronjs.org/docs/latest/tutorial/process-model)); Tauri uses the system web view instead of shipping one ([process model](https://v2.tauri.app/concept/process-model/)). Neither page gives a RAM figure, so measure an empty window of each candidate on the target machine.
3. A job that runs a few times a day is a scheduled task that starts, works and exits, not a service that waits all day.
4. A page that rarely changes is static or cached, not rendered on every request.

## 3 · Rules for every app

1. **Hidden means stopped.** When the window is minimised, covered, in the tray, or the tab is hidden: stop animation, redraw, polling, camera, sensors and video. Resume with one fresh read, not a replay of what was missed.
2. **Be told, do not ask.** Push, file watcher, database notification or webhook before a poll. When only a poll exists: the longest interval the user will accept, longer each time nothing changed, stopped while hidden.
3. **Batch and allow slack.** One timer for several small jobs. Group network calls and disk writes. Give repeating timers a tolerance so the system can wake once for many (Apple's archived guide says at least 10% of the interval).
4. **Load on first use, free after use.** Heavy screens, models, fonts and libraries load when opened. Free big buffers, images and web views when the screen closes, and an AI model after a set idle time.
5. **Heavy optional work waits for power.** Indexing, sync, thumbnails and backup run in the background at low priority, pause on battery saver, and can be paused by the user.
6. **Send less.** Compress text, cache with versioned URLs, ask only for the fields and rows on screen, and send images at display size.
7. **Exit fully.** Closing the app ends its child processes, timers and temporary files. Check the process list after closing.

Never pay for the saving with lost data, a missed alarm, a weaker security check or a screen that shows stale data without saying so.

## 4 · Switches per platform (official pages, checked 2026-12-28)

| Platform | Use | Source |
|---|---|---|
| Windows, background work | EcoQoS: `SetProcessInformation` with `ProcessPowerThrottling`, `ControlMask` and `StateMask` both `PROCESS_POWER_THROTTLING_EXECUTION_SPEED`. Never for foreground or time-critical work | [SetProcessInformation](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-setprocessinformation) |
| Windows, timers | Avoid `timeBeginPeriod`: a high resolution can keep the CPU out of its power-saving modes. If needed, pair it with `timeEndPeriod` right after | [timeBeginPeriod](https://learn.microsoft.com/en-us/windows/win32/api/timeapi/nf-timeapi-timebeginperiod) |
| Windows, battery saver | Windows App SDK `PowerManager.EnergySaverStatus` and `EnergySaverStatusChanged`; Win32 `GetSystemPowerStatus` (`SystemStatusFlag` 1 = saver on) | [PowerManager](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.windows.system.power.powermanager) · [SYSTEM_POWER_STATUS](https://learn.microsoft.com/en-us/windows/win32/api/winbase/ns-winbase-system_power_status) |
| WebView2 | One shared `CoreWebView2Environment`; when inactive `MemoryUsageTargetLevel = Low` and `TrySuspendAsync()` (best effort), then `Resume()`; `Dispose()` when closed | [WebView2 performance](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/performance) |
| Electron | Keep `backgroundThrottling` at its default `true`; load modules late; bundle the code; `Menu.setApplicationMenu(null)` when there is no menu; hide or destroy unused windows | [performance](https://www.electronjs.org/docs/latest/tutorial/performance) · [web preferences](https://www.electronjs.org/docs/latest/api/structures/web-preferences) |
| Web page | `visibilitychange` to stop work; `IntersectionObserver` instead of scroll handlers; `content-visibility: auto` with `contain-intrinsic-size` for long pages. Browsers throttle hidden timers, but by different rules, so stop them yourself | [Page Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) · [content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility) · [Chrome timer throttling](https://developer.chrome.com/blog/timer-throttling-in-chrome-88) |
| Android | WorkManager with constraints (`RequiresCharging`, `BatteryNotLow`, `NetworkType`), periodic work at least 15 minutes apart, push through FCM. Doze cuts the network, ignores wake locks and defers jobs on an unused phone, so never fight it. Google counts 2 hours or more of wake locks in 24 hours as excessive | [define work](https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work) · [Doze](https://developer.android.com/training/monitoring-device-state/doze-standby) · [excessive wake locks](https://developer.android.com/topic/performance/vitals/excessive-wakelock) |
| iOS, macOS | `BGTaskScheduler` (iOS), `NSBackgroundActivityScheduler` (macOS); do less when `ProcessInfo.isLowPowerModeEnabled`; MetricKit for field data | [BGTaskScheduler](https://developer.apple.com/documentation/backgroundtasks/bgtaskscheduler) · [low power mode](https://developer.apple.com/documentation/foundation/processinfo/islowpowermodeenabled) · [timers](https://developer.apple.com/library/archive/documentation/Performance/Conceptual/power_efficiency_guidelines_osx/Timers.html) |
| Server | Runtime caps and measured limits: `infra-and-deploy` step 4. Scale idle services to zero where a cold start is acceptable; test and staging sleep outside working hours | [Container Apps scaling, one example](https://learn.microsoft.com/en-us/azure/container-apps/scale-app) |

`prefers-reduced-data` and the Battery Status API are not supported widely enough to rely on (MDN, checked 2026-12-28): use them only as an extra.

## 5 · Disk: everything that grows has a ceiling

| What grows | Ceiling |
|---|---|
| Log files | Rotate by size and count, delete by age. Docker's default `json-file` driver has no size limit: set `max-size` and `max-file` (for example `10m` and `3`), or use the `local` driver, which rotates by default. Existing containers must be recreated ([json-file](https://docs.docker.com/engine/logging/drivers/json-file/) · [local](https://docs.docker.com/engine/logging/drivers/local/)) |
| Cache folder | A maximum size and age, kept in the system's cache folder, cleared by a button in settings |
| SQLite file | It does not shrink after deletes by default. Set `auto_vacuum` when the database is created, or run `VACUUM` at a quiet time; it may need up to twice the file's size free ([pragma](https://sqlite.org/pragma.html#pragma_auto_vacuum) · [vacuum](https://sqlite.org/lang_vacuum.html)) |
| Uploads and exports | Originals once, smaller copies made on demand, temporary exports deleted after download or a set age |
| Old app versions and update downloads | Keep the current and the previous one |
| Install size | Production dependencies only. .NET: `PublishTrimmed` for self-contained apps, but not WPF or Windows Forms ([trimming](https://learn.microsoft.com/en-us/dotnet/core/deploying/trimming/trim-self-contained) · [limits](https://learn.microsoft.com/en-us/dotnet/core/deploying/trimming/incompatibilities)) |

Never delete user data to stay under a ceiling: only logs, caches and files the app can make again.

## 6 · Prove it

1. Build the release version. Open the main screen and wait until loading has finished.
2. Idle and visible: `node <performance-profiling>/scripts/idle-check.mjs --pid <pid> --seconds 60 --max-cpu-pct 1`. Repeat with the window minimised or in the tray.
3. Run the main job 100 times or for 30 minutes, let it rest, then measure again: RAM should return near the first number.
4. Close the app: no process of it is left.
5. Battery on Windows: `powercfg /energy /duration 60` on an idle machine lists what blocks power saving, and `powercfg /srumutil` gives the energy estimate per app ([powercfg](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options)). Web: the Performance monitor panel in Chrome DevTools. A container: `infra-and-deploy/scripts/footprint.mjs`.
6. Write the numbers, the machine and the date beside the budget. Not measured → write `ยังไม่ได้ตรวจ`.

## 7 · Limits

- Meet the budget, then stop. Tuning beyond it costs readability for a gain nobody feels.
- A saving that makes the first click slow is a poor trade: keep what the user touches first ready, and load the rest later.
