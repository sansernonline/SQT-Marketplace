# Observing the target at runtime

Ideas adapted from REA's `runtime-observation.md` (MIT · © 2026 morluto). The original lets the agent call tools that run the target without asking each time. This file changes that to **the user approves a written run plan first**: one yes per plan inside a throwaway container, every time anywhere else.

Use runtime only when static evidence truly cannot answer the question, and record the reason in the evidence ledger.

## 1 · Before running anything

Ask the user in one message that says everything, then wait for the answer:

- What will run (full command) · on which file or app · where (which container, or which emulator) · for how long · what will be collected
- Whether the target may reach the network (default: off)

**Run plan, one yes (owner 2026-12-17: stop re-asking for each step of an agreed run).** When every step runs inside a throwaway `infra-and-deploy` container with `--network none` and only the `.workspace/re/` work folder mounted, write the whole plan in that one message: the numbered commands, the target's SHA-256, the container image and the time box. One yes covers every step in the list, and the plan is copied into the ledger. When the user already agreed in advance ("I agree to everything, don't ask again"), still show the plan before the first command runs, then take their next go (for example "the file is in place") as the yes and run every step without asking again; do not add a separate yes question (owner 2026-12-17: fewer questions). Ask again only for a command not on the list, a longer time box, network on, a run on the user's machine or a real device, or sending anything off the machine. The browser row in section 3 and device changes stay ask-every-time, because they act on things outside the container.

If the user answers no, record it in the authorization record's field "การรันที่ถูกปฏิเสธ" (runs refused) and never ask again with the same command. Continue as far as static work allows, and record the missing part as an unknown.

## 2 · Where to run

| Target | Where to run |
|---|---|
| Unknown origin · untrusted · malware | `infra-and-deploy` container only · network off (`--network none`) unless the user allows it · mount no user folder except the work folder in `.workspace/re/` |
| The user's own software that the user already runs every day | The user's machine is allowed, if the user permits |
| Android app | An emulator created for this job, not a personal phone |
| Untrusted Windows app | A Linux container cannot run it · use Windows Sandbox (skill [`windows-sandbox`](../../windows-sandbox/SKILL.md)), which runs it and brings back the output, or a VM the user prepares |

Runtime observation is behavior evidence, not containment. A debugger and Frida do not keep the target away from the machine.

## 3 · Who clicks

| Actor | Method | Must ask |
|---|---|---|
| The user clicks, the agent reads the result | The user opens DevTools or records a HAR and sends the file | Pick the page and step from the goal; unknown → `(รอยืนยัน · ผู้ใช้: which page and step)` |
| The agent drives the browser or app itself | Playwright in `infra-and-deploy`, following the announced steps | **Every time** · opening a new page may wipe an unsaved form; tell the user first |

Report clearly who clicked. For passive viewing, never write that the agent clicked, opened a page, or saw what happened before recording began.

## 4 · Electron

- You may attach DevTools to the main process with `--inspect` only when the fuse `EnableNodeCliInspectArguments` is on. Read it from the file first with `python -I scripts/electron_fuses.py <app exe>`, which never launches the app (it reads the first fuse wire only, so check each slice of a universal macOS build separately). If it is off, the app ignores `--inspect`; do not look for a way around it.
- For a renderer window that can open DevTools (Ctrl+Shift+I), the user opens it.
- Never edit the app's asar file or fuses to open a way in. That counts as modifying the target.

## 5 · Tools that run and attach to processes

Every tool in this table needs the user's yes as in section 1 (one yes per run plan inside a throwaway container with the network off, every time anywhere else), and the user installs it from the official source.

| Tool | Used for | Install from |
|---|---|---|
| x64dbg · WinDbg | Debug Windows programs | x64dbg.com · Microsoft Store / learn.microsoft.com |
| GDB · LLDB | Debug Linux · macOS | The system package manager |
| Frida | Inject scripts into a process | `pip install frida-tools` from PyPI (the user runs it) · since Frida 17 the Java, ObjC and Swift bridges are no longer built into the runtime (frida.re release news, 2025-05-17), so a script written from memory for older versions may fail: record the frida and frida-tools versions in the ledger and read that version's release notes before writing a script |
| adb | Control an Android device | Android SDK Platform-Tools |
| Process Monitor | See files and registry the program touches | Sysinternals (learn.microsoft.com) |

- Never attach to a process the user is currently using (for example a browser logged in to a bank), even if the user permits. Start a new one in a sandbox instead.
- Label results seen at runtime `ตรวจจริง` (verified) with the command, time and where it ran. For secrets seen in memory or logs, report only the name.

## 6 · Close the session

- Detaching Frida or closing a debugger can leave the target running. After the session, list processes (`tasklist` on Windows · `ps` elsewhere) and stop only what you started, by its process id.
- A cancelled or timed-out command is not proof that its cleanup ran. Check the process list and the work folder yourself.
- Write in the ledger what you started, its process id, and when it stopped. Anything still running is a finding for the user, not something to hide.
