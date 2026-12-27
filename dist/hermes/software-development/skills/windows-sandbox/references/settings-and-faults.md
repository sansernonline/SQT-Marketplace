# Windows Sandbox: settings, the wsb command, and faults

"Measured" means run on Windows 11 Pro build 26300, app version 0.8.114.0, on 2026-12-27. The rest is from the Microsoft pages at the end.

## Settings in a .wsb file

An XML file with everything inside `<Configuration>`. Values are `Enable`, `Disable` or `Default` unless the row says otherwise. Microsoft's own CLI example writes `Disabled`, but the settings page lists `Disable`: use `Disable`.

| Setting | When left out | Set it to |
|---|---|---|
| `<Networking>` | On, and it can reach the local network | `Disable` unless the job downloads something |
| `<MappedFolders>` | None | One `<MappedFolder>` per folder: `<HostFolder>` (full path, must exist), `<SandboxFolder>`, `<ReadOnly>` |
| `<ReadOnly>` in a mapped folder | `false`: the program can change and delete your files | `true`, except for one folder made for results |
| `<ClipboardRedirection>` | On: the sandbox can read what you copy | `Disable` for programs you do not trust |
| `<AudioInput>` | On: the microphone is shared | `Disable` |
| `<VideoInput>` · `<PrinterRedirection>` | Off | Leave off |
| `<vGPU>` | On | `Disable` for programs you do not trust; `Enable` for 3D or video |
| `<ProtectedClient>` | Off | `Enable` for one more wall; it may block copying files in and out |
| `<MemoryInMB>` | Up to 4 GB | A number; below 2048 is raised to 2048 |
| `<LogonCommand><Command>` | None | One command after login; put several steps in a script in a mapped folder |

## Driving wsb by hand (Windows 11 24H2 or later)

```powershell
wsb list
wsb start --config "<Configuration><Networking>Disable</Networking></Configuration>"
wsb share --id <id> -f C:\work\try-app -s C:\in
wsb exec --id <id> -r System -c "cmd /c dir C:\in"
wsb connect --id <id>
wsb stop --id <id>
```

What the script handles for you, and you must handle by hand:

| Behaviour (measured) | What to do |
|---|---|
| `exec` never returns the program's text | Send it to a file in a writable mapped folder: `cmd /c app.exe > C:\out\log.txt 2>&1` |
| With `--raw`, a program that failed with code 5 still made `wsb` itself exit 0 | Read `ExitCode` in the JSON |
| Stopping a waiting `exec` leaves the program running inside | Only `wsb stop` ends it |
| `-r ExistingLogin` fails with `0x80070520` until someone is logged in, and login took over 12 seconds after `connect` | `wsb connect`, then try again every few seconds |
| A second `start` fails with `0x800401F6` | Only one at a time: wait for the first |
| `start` or `list` right after a `stop` can fail with `StatusCode="Cancelled"` or `"Internal"` | Wait 5 seconds and try again |
| Ending `wsb start` early does not stop the opening, and `wsb list` does not show it until it is ready | Wait up to 3 minutes, then `wsb list` again |
| `wsb stop` leaves the sandbox window on screen | Close the window |
| A screenshot taken with PowerShell shows only a corner of the screen | Call `SetProcessDPIAware` in the same script before capturing; the `HIGHDPIAWARE` registry flag did not help |

## What is and is not inside

- No `winget` (measured). No Store apps such as Notepad, Calculator or Terminal from 24H2. Nothing installed on the host is there: bring installers in the mapped folder.
- The logged-in user is an administrator (measured), so a test for "works without admin rights" is not valid here.
- Closing it deletes everything except files written to a writable mapped folder. A restart from inside keeps the data on Windows 11 22H2 or later; this was not tested through the script.
- On a busy laptop with 3 to 8 GB of RAM free, the first PowerShell command took about 20 seconds, a short job 1.5 minutes in all, and a job with a screenshot over 5 minutes (measured 2026-12-27 and 2026-12-28). A laptop that goes to sleep stops the test until it wakes. Prefer `cmd` for small steps.

## Faults

| What is seen | Cause and fix |
|---|---|
| `wsb` is not found | Windows older than 24H2, or the app has not updated: open Windows Sandbox once from Start, or use a `.wsb` file |
| The sandbox does not start with a `.wsb` | `<HostFolder>` does not exist, or `&` in a path is not written `&#38;` |
| "Windows Sandbox" is missing from Windows Features | Windows Home, or virtualization is off in the BIOS |
| It must run inside another VM | On that VM's host: `Set-VMProcessor -VMName <name> -ExposeVirtualizationExtensions $true` |
| The program waits forever | It is asking something: run with `--shot`, then find its silent switch |

## Sources

Read 2026-12-27, all under Microsoft Learn: [overview](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/) (updated 2026-10-08) · [install](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-install) (2026-03-31) · [.wsb settings](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-configure-using-wsb-file) (2026-03-31) · [wsb command](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-cli) (2025-01-24) · [versions](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-versions) (2026-05-28)
