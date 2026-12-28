# Test machines — make the computer you lack, use it, throw it away

> **One rule:** a missing server, OS or clean machine is never a reason to stop or to ask the owner for hardware. Make a disposable one, test on it, and remove it (owner 2026-12-24: "ผมอยากให้คุณทำให้ แทนการต้องไปหา physical server มาทดสอบ").

A VM that already exists and stays → [`vm-daily.md`](../../infra-and-deploy/references/vm-daily.md) in `infra-and-deploy`.

## Pick the lightest route that can show the fault

| The test needs | Route | Cost on the host |
|---|---|---|
| A service, a database, a Linux build, one app | Docker container ([`infra-and-deploy`](../../infra-and-deploy/SKILL.md)) | Smallest |
| A clean Ubuntu with systemd: an install script, a service that must come back after a restart, snapshot and roll back | `test-machine.mjs up <name>-qa` (its own WSL2 distro) | About 0.5 GB of RAM |
| Its own kernel, kernel modules, a real boot, a firewall, or code you do not trust | `test-machine.mjs up <name>-qa --kind vm` (VirtualBox) | 1 GB of RAM, slow (see below) |
| A Windows installer or app on a clean Windows | Windows Sandbox ([`windows-sandbox`](../../windows-sandbox/SKILL.md)) | One at a time, 2 GB of RAM or more |
| Several servers talking to each other | Docker Compose first; two small VMs only when the kernel or network matters | Add up the RAM first |

## Linux: one script does it all

`<skill>` is this skill's folder. Run from any folder on a Windows host.

```bash
node <skill>/scripts/test-machine.mjs check
node <skill>/scripts/test-machine.mjs up shop-ubuntu-qa
node <skill>/scripts/test-machine.mjs snapshot shop-ubuntu-qa clean
node <skill>/scripts/test-machine.mjs copy shop-ubuntu-qa ./install.sh /tmp/install.sh
node <skill>/scripts/test-machine.mjs exec shop-ubuntu-qa "sudo bash /tmp/install.sh && systemctl is-active shop"
node <skill>/scripts/test-machine.mjs reboot shop-ubuntu-qa
node <skill>/scripts/test-machine.mjs exec shop-ubuntu-qa "systemctl is-active shop"
node <skill>/scripts/test-machine.mjs restore shop-ubuntu-qa clean
node <skill>/scripts/test-machine.mjs down shop-ubuntu-qa
```

1. **Write the expected result first**, then run. `exec` prints the output and exits with the command's own code, so a script can check it.
2. **Take a snapshot before the step under test**, and restore it for every retry. A second run on a dirty machine proves nothing.
3. **Prove the check can fail**: run it once before the install and see it go red.
4. **Always finish with `down`**, also after a failure, once the logs you need are copied out. Report the machine, the commands and the result.

In the WSL machine you are `root`; in the VM you are `qa` with `sudo`, so `sudo` works in both.

Measured on 2026-12-24 on one laptop with Docker Desktop on and 1–4 GB of RAM free. Both machines passed the whole round: install a service, restart, see it come back, roll back, remove.

| | WSL machine | VM, 1 processor |
|---|---|---|
| Ready, image already downloaded | 35 s to 2.5 min | about 3 min |
| Restart | 4–11 s | 3 min |
| Snapshot · restore | 34–53 s · 34–95 s | 6 s · 1 min |
| First download | 389 MB | 578 MB |

A busy host makes the VM far slower: with other heavy jobs running, one boot took over 10 minutes, and a try with `--cpus 2` crashed while starting. Keep one processor. Downloaded images stay in `%LOCALAPPDATA%/test-machines/images` for the next run and may be deleted at any time.

A restart of the WSL machine restarts systemd and every service, but not the kernel, which all distros share. A fault in the boot loader, kernel or disk mounting needs `--kind vm`.

What the script takes care of: it checks each downloaded image against the publisher's hash, waits before `up` until the host has enough free RAM, leaves Windows drives unmounted in the WSL machine, logs in to the VM with a key made for it and opens that port to this computer only, and refuses a name that another VM or distro already has, so it never touches a machine it did not make. In Git Bash put `MSYS_NO_PATHCONV=1` in front, or a remote path such as `/tmp/x` is rewritten to a Windows path.

## Windows: Windows Sandbox

A clean Windows that is wiped when it closes, one at a time. The skill [`windows-sandbox`](../../windows-sandbox/SKILL.md) has the script that runs an installer or app in it and brings back the output, exit code and a screenshot.

Needing clicks inside the window → [sandbox-mcp](https://github.com/shanselman/sandbox-mcp) (MIT) adds them. It is a third-party tool: read its code and settings before adding it. A Windows that must roll back or last for days → a VirtualBox VM from Microsoft's evaluation ISO ([Windows Server 2025, 180 days](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2025) · [Windows 11 Enterprise, 90 days](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-11-enterprise)); this route is ยังไม่ได้ตรวจ on a real machine.

## Safety

- **Never change the host to make a VM work**: no turning Hyper-V, Virtual Machine Platform or WSL off or on. VirtualBox's manual advises switching Hyper-V off for speed ([troubleshooting](https://www.virtualbox.org/manual/topics/Troubleshooting.html), read 2026-12-24), but Docker Desktop and WSL2 need it.
- **WSL is not a wall.** Its distros share one kernel, so code you do not trust goes in a VM or Windows Sandbox. The VM cannot open services that listen only for this computer (`127.0.0.1`), but it can still reach the internet, the local network and host services that listen on every address.
- **No real secrets, customer data or company network** on a test machine. Use made-up data.
- **Do not install the VirtualBox Extension Pack** for company work: it is free only for personal or educational use ([licensing FAQ](https://www.virtualbox.org/wiki/Licensing_FAQ), read 2026-12-24). The base program is enough.
- One VM at a time when free RAM is under 4 GB. Never close the owner's programs to make room.

## What a test machine cannot show

GPU speed · real network speed and distance · ARM behaviour · firmware and BIOS · USB keys and other devices · macOS without a Mac. Test everything else, then name the rest as not tested, with the hardware or rented machine it would take.

## Other tools looked at (2026-12-24)

| Tool | Why it is not the default here |
|---|---|
| [Multipass](https://canonical.com/multipass/docs/latest/) | Good for Ubuntu, but its installer needs administrator rights once. Fine when it is already installed |
| Vagrant | Extra install; release 2.4.9 is under the BUSL licence ([file](https://raw.githubusercontent.com/hashicorp/vagrant/v2.4.9/LICENSE)) |
| Hyper-V PowerShell | Needs administrator rights or the Hyper-V Administrators group |
| [mcp-virtualbox](https://github.com/chryaner/mcp-virtualbox) · [terrarium](https://github.com/chryaner/terrarium) | Can click inside a VM's screen; young projects, and the first can delete any VM |
| Cloud sandboxes (E2B, Daytona) | Cost money after the first credit |
