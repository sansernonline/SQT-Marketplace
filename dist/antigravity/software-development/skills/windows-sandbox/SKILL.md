---
name: windows-sandbox
description: Use for Windows Sandbox, a .wsb file, or trying an unknown .exe safely
---

# windows-sandbox — a clean Windows that is thrown away after each use

> **One rule:** the sandbox may see only a folder made for this job, read-only, with the network off. Open more only when the job cannot work without it, and say which part was opened.

## Pick the way

| The user wants | Do |
|---|---|
| The agent to try a program, installer or script and report what happened | `run` below |
| To click around in it themselves | `file` below: write a `.wsb` they double-click |
| A setting of a `.wsb` file, or a fault to fix | [`references/settings-and-faults.md`](references/settings-and-faults.md) |
| Linux, snapshots, or a machine that is still there tomorrow | Not this skill: `test-automation` [`references/test-machines.md`](../test-automation/references/test-machines.md) |
| To know how a suspicious program works inside | Permission first, then `reverse-engineering`; this skill is only the place it runs |

## Run something and get the result back

`<skill>` is this skill's folder.

```bash
node <skill>/scripts/sandbox.mjs check
node <skill>/scripts/sandbox.mjs run --in ./try-app --out ./try-app-results-1 -- 'setup.exe /S'
node <skill>/scripts/sandbox.mjs run --in ./try-app --out ./try-app-results-2 --shot 30 -- 'app.exe'
```

1. Run `check`. Each `MISSING` line names its own fix. "In use" means someone has a sandbox open: wait, never close it.
2. Make a new folder with only the files this job needs, and pass it as `--in`. Never a real work folder, Downloads, or anything with passwords, keys or customer data: a program in the sandbox can read all of it. `--out` must be new or empty, because the program can change or delete what is there.
3. Write the expected result before running: which file, service or window should appear.
4. Run it in the background, or give your shell tool a longer time limit than `--minutes`: a small job took 1.5 minutes on a busy laptop. Put the whole command in one single-quoted string; without the quotes, `&&` and `>` run on the real machine. The command starts in `C:\work`, a writable copy of `--in`. Anything to keep goes to `C:\out`, which is `--out` on the host. A command with several steps or double quotes goes in a `.cmd` file inside `--in`.
5. Read the exit code and `output.txt`, and open `screen.png` when `--shot` was used. Exit code 0 from an installer is not proof: check in the same run that the program is there, for example with a `try.cmd` holding `setup.exe /S` and then `dir "C:\Program Files\App"`.
6. Report the command, the network setting, the exit code, what was seen, and what was not tested.

| Option | Use when |
|---|---|
| `--net` | The program must download something. It then reaches the internet and the local network too, so not for a program you do not trust |
| `--window` | It needs a logged-in user: a per-user installer or a screen. Without it, commands run as SYSTEM and no window can be seen. Opens a sandbox window on the user's screen |
| `--shot <seconds>` | You need to see the screen: that long after the command starts, saves `screen.png` and closes the sandbox, finished or not. Turns on `--window` |
| `--minutes <n>` | The job takes more than 10 minutes. At the limit it prints `STILL RUNNING`, closes the sandbox and exits with 124 |
| `--keep` | You will send more commands. Close it with the `wsb stop` line it prints |

A silent switch differs per installer (`/S`, `/quiet`, `/VERYSILENT`). An installer or an error box that waits for a click never ends without one: run it again with `--shot` to see what it is asking.

## Give the user a file to double-click

```bash
node <skill>/scripts/sandbox.mjs file try-app.wsb --in ./try-app
```

The sandbox opens with their files in `C:\in`, read-only, network off. Add `--out <folder>` when they need to save results. Tell them in plain words: closing the window deletes everything inside except files saved in `C:\out`. This also works on Windows builds without the `wsb` command.

## Turn it on

It needs Windows 10 (1903 or later) or 11, Pro, Enterprise or Education, never Home, with virtualization on in the BIOS. Turning it on changes Windows and may need a restart, so the owner approves it. The command, in PowerShell opened as administrator:

```powershell
Enable-WindowsOptionalFeature -Online -All -FeatureName "Containers-DisposableClientVM"
```

Do not turn Hyper-V, WSL or Virtual Machine Platform off to fix a fault: Docker Desktop and WSL need them.

## Check before done

- The network was off and `--in` read-only, or the report says why not.
- `wsb list` shows no sandbox that you started, and nobody else's was closed. A run that was killed leaves its sandbox open: the next `run` closes it by itself.
- Files in `--out` came from the tested program: read them as data, and never run them on the host.
- "Nothing bad happened in the sandbox" is not reported as "the file is safe". A program can stay quiet when it sees a sandbox or has no network. For safety, also check the publisher's signature and scan the file.

## References

- [`references/settings-and-faults.md`](references/settings-and-faults.md) — every `.wsb` setting, driving `wsb` by hand, faults seen and their fixes, sources
