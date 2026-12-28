# Running a VM you keep (VirtualBox on Windows · Proxmox)

> **One rule:** look at the machine before you touch it, and never power off, delete or resize a VM you did not make unless the user asked for that VM by name.

A throwaway VM for one test is another job: [`test-machines.md`](../../test-automation/references/test-machines.md) in `test-automation`.

## Contents

- [Start, reach, stop](#start-reach-stop)
- [It is slow, frozen or not answering](#it-is-slow-frozen-or-not-answering)
- [Change it safely](#change-it-safely)
- [Proxmox](#proxmox)
- [Report](#report)

## Start, reach, stop

On Windows the tool is `"C:/Program Files/Oracle/VirtualBox/VBoxManage.exe"` (called `VBoxManage` below).

| Step | Command | Check |
|---|---|---|
| What exists, what runs | `VBoxManage list vms` · `VBoxManage list runningvms` | Note which were off, and leave those off at the end |
| Settings | `VBoxManage showvminfo <vm> --machinereadable` | `VMState`, `cpus`, `memory`, `Forwarding(…)` |
| Start, no window | `VBoxManage startvm <vm> --type headless` | Poll the service itself, not the VM state: `running` comes long before the service answers |
| Reach it (NAT) | `ssh -i <key> -p <forwarded port> <user>@127.0.0.1` | Bind forwarded ports to `127.0.0.1` |
| See a boot that hangs | `VBoxManage controlvm <vm> screenshotpng <file>` | Open the picture: a login prompt, an fsck or a kernel message tells more than a timeout |
| Stop | `ssh … sudo systemctl poweroff`, else `VBoxManage controlvm <vm> acpipowerbutton` | Wait until `VMState="poweroff"` |

`controlvm <vm> poweroff` pulls the plug and can lose data. Use it only when both clean ways failed for several minutes, and say so in the report.

Give a slow boot a limit from its last measured time, not a guess. If the service is up but a tunnel or public name still fails, test `localhost` first: that separates the VM from the network.

## It is slow, frozen or not answering

Read the log before changing anything: `<VM folder>/Logs/VBox.log` (older runs are `.1` to `.3`).

| Line in `VBox.log` | Meaning |
|---|---|
| `HM: HMR3Init: Attempting fall back to NEM` | Windows holds the processor's virtualization (Hyper-V, WSL2, Docker Desktop, core isolation), so VirtualBox runs on top of it, slower |
| `TM: Giving up catch-up attempt at a … ns lag` | The guest clock fell at least a minute behind: the VM did not run for that long |
| `Guest seems to be unresponsive` · `Guest is alive (gone … ns)` | How long the guest was silent. Add these up to measure freezes |
| `Changing the VM state from 'RUNNING' to 'SUSPENDING'` | The host went to sleep |

1. **Rule out host sleep first.** The left column of the log counts from the start of the VM: add it to the `Log opened` time on line 2, which is UTC. Compare the freeze times with Windows events (`Microsoft-Windows-Kernel-Power`: 506 and 507 = entering and leaving Modern Standby, 42 and 107 = sleep and resume). A laptop that sleeps stops its VMs, so a VM on a laptop is not a server. Fix: keep the laptop awake while plugged in (a Windows setting, so the user decides), or move the VM to a machine that stays on.
2. **Measure idle and busy apart.** A probe every few seconds can keep a VM awake and hide the fault. Leave the VM alone, with no probe and no SSH, for at least twice the usual gap between freezes, then read the log.
3. **Change one setting per trial**, the same length each time, and write down the numbers. Judge a trial by lags **and** by whether the service comes back. Measured 2026-12-28, one Ubuntu VM on VirtualBox 7.2.4 over NEM, Windows awake: 2 processors gave 14 lags of 1 to 7 minutes in 81 minutes; 1 processor gave none, but the site was still down 33 minutes after the start, so the original 2 went back. In that state the VM's busiest thread got about 14% of one core while the guest had a load of 9: the VM was starved, not idle, and no processor count cured it.
4. **Do not switch Hyper-V, Virtual Machine Platform, WSL or core isolation off** to speed a VM up: Docker Desktop and WSL2 run on the Windows hypervisor, and core isolation is a security setting. Still frozen after the trials → update VirtualBox, or move the VM to Proxmox, where nothing sits between it and the processor.
5. A freeze also breaks tests: `timeout` and time stamps inside the guest jump when its clock catches up. Time a test from the host.

## Change it safely

- **Snapshot before a risky change** (`VBoxManage snapshot <vm> take <name>`), and remove it once the change holds: each snapshot keeps growing on disk. A snapshot sits on the same disk, so it is not a backup.
- **Processors, memory and disk size change only while the VM is off.** Write the old value down first.
- **The virtual disk grows and does not shrink when files are deleted inside.** To get space back: fill free space with zeros in the guest, power off, then `VBoxManage modifymedium disk <file.vdi> --compact`. It needs free space on the host while it runs.
- **A data disk that may be late** needs `nofail` in the guest's `/etc/fstab`, or one slow mount stops the whole boot at "Press Enter for maintenance".
- **Test writes away from real data:** start a second container from the same image inside the VM, with its own name and empty volumes, on a port bound to `127.0.0.1`, and remove it after.

## Proxmox

Everything here follows the Proxmox manuals ([`qm`](https://pve.proxmox.com/pve-docs/qm.1.html) · [cloud-init](https://pve.proxmox.com/wiki/Cloud-Init_Support), read 2026-12-28); no command has been run on a real Proxmox host yet (ยังไม่ได้ตรวจ). Run `qm help <command>` on the host, because options differ between versions.

1. **Look first:** `pveversion` · `qm list` · `pvesm status` (free storage) · `qm config <vmid>`.
2. **Make a template once from a cloud image,** then clone it, so no installer is clicked through:
   ```bash
   qm create 9000 --name ubuntu-template --memory 4096 --cores 2 --net0 virtio,bridge=vmbr0 --scsihw virtio-scsi-pci
   qm set 9000 --scsi0 local-lvm:0,import-from=/root/<cloud-image>.img
   qm set 9000 --ide2 local-lvm:cloudinit --boot order=scsi0 --serial0 socket --vga serial0
   qm template 9000
   qm clone 9000 <vmid> --name <app> --full
   qm set <vmid> --sshkeys <public key file> --ipconfig0 ip=<address>/24,gw=<gateway> --onboot 1 --agent enabled=1
   qm resize <vmid> scsi0 +20G
   qm start <vmid>
   ```
   Check the image against the publisher's hash before importing it. `--agent` also needs `qemu-guest-agent` installed in the guest.
3. **Stop with `qm shutdown <vmid>`.** `qm stop` pulls the plug. `qm destroy` deletes the disks: only on the user's word, with the id and name read back from `qm config`.
4. **Snapshot is not backup:** `qm snapshot <vmid> <name>` before a change; `vzdump <vmid> --storage <other disk>` for a copy that survives a lost disk. Restore one into a new id once, to know that it works.
5. **Docker goes in a VM**, not on the Proxmox host itself.
6. **A public service needs** a name that points to the public address and ports 80 and 443 forwarded to the VM. Never forward the Proxmox web page (port 8006) to the internet.

## Report

Say which VM, what it was before, what you changed with old and new values, the measured numbers, and whether it is on or off now.
