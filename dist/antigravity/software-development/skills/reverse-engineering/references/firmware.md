# Firmware and device filesystems

For firmware image files · archives embedded in a device · filesystems already extracted. Read files only; never write or flash to the device.

## 1 · Before extracting

- Work on a copy in the work folder. Record the file's SHA-256 and origin (downloaded from the maker · pulled from the user's device) in the evidence ledger.
- Writing or flashing to a device needs separate permission every time, because the device may become unusable.
- Never run extracted executables on the user's machine. If you need to watch it run, do it in `infra-and-deploy` per [runtime-observation](runtime-observation.md).
- Check tools with `node scripts/check-tools.mjs --target firmware`. Binwalk and Unblob are usually installed in Linux or WSL. The checker on Windows cannot see inside WSL, so a `missing` result does not mean absent: check WSL yourself with `wsl -e sh -c "command -v binwalk unblob"` (read-only), and only if both are missing there too, list the install under ต้องให้คุณทำ.

## 2 · Triage before extracting

| What to look at | How | What it tells you |
|---|---|---|
| Size and magic bytes | `python -I scripts/triage.py <image>` | A known file type, or a raw binary |
| Embedded signatures | `binwalk <image>` | Offsets and data types, such as bootloader · kernel · squashfs · zip headers |
| Entropy | `binwalk -E <image>` | A stretch with high entropy almost throughout is usually compressed or encrypted |
| Partitions | From signatures and the device's documentation | The boundaries of each part |

**An image with no header** (raw flash dump): before Ghidra you need the CPU, the byte order and the load address. Work these out from the image first, then name the chip as `(รอยืนยัน · ผู้ใช้: ชื่อชิปหรือ datasheet)` and keep going rather than waiting (owner 2026-12-17). For an ARM Cortex-M image, the first word is usually the initial stack pointer (an address in RAM) and the second the reset vector (an odd address inside flash); check both against the datasheet's memory map and label the result `อนุมาน` until code disassembles cleanly from there.

Binwalk 3 is a rewrite and its options differ from version 2 (newest release v3.1.0, seen 2026-12-16): read `binwalk --help` of the installed version before using the commands on this page.

A signature only says something is there. It does not confirm the structure of the whole image, and it can be a false hit. Label it `อนุมาน` (inferred) until it actually extracts.

## 3 · Extract

```bash
unblob -e _to_delete/re/<ชื่อ>/unblob <image>       # แตกทุกชั้นลงโฟลเดอร์แยก
binwalk -e -C _to_delete/re/<ชื่อ>/binwalk <image>  # ทางเลือก ถ้ามีแค่ Binwalk
```

- Always extract into a new folder under `_to_delete/re/`. Never overwrite existing files. Check disk space first, because an image nested in many layers can grow several times when extracted.
- The commands in this section were not tried on the machine where this document was written, because it has no Binwalk or Unblob (`ยังไม่ได้ตรวจ`, not yet checked). Read `--help` for the version the user installed before running.

## 4 · Read the extracted result

1. Write the full file list with SHA-256 to a file, then read only parts of it.
2. Read the config (`/etc` · `.conf` · `.ini` files · files called by system startup) to learn which services are on and which ports are listening.
3. Pass binaries of interest to [native-binaries](native-binaries.md). An image with no header needs its architecture and entry point first: infer them as in section 2 or from the device documentation, and mark the guess `อนุมาน` until the user confirms the chip.
4. For parts that are encrypted or cannot be extracted, record them as `ยังไม่ได้ตรวจ` (not yet checked) and say what is needed to read them.

## 5 · Report

- Every conclusion points to a file · an offset in the image or a path in the extracted folder.
- Never state the device's runtime behavior from static evidence alone.
- For embedded keys · certificates · passwords, report only the name and location. Do not paste the value, and tell the user whether to change it.
