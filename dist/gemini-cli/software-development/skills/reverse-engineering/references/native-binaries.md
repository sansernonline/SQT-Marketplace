# Native (PE · ELF · Mach-O) and .NET

Ideas adapted from REA's `native-and-artifacts.md` (MIT · © 2026 morluto), rewritten to use local scripts and a Ghidra the user installed.

| Section | |
|---|---|
| [1 · Native, step by step](#1--native-step-by-step) | [2 · .NET](#2--net) |
| [3 · Ghidra headless](#3--ghidra-headless) | [4 · Packed files and special languages](#4--packed-files-and-special-languages) |

## 1 · Native, step by step

Every step only reads the file. The binary is never loaded or run.

| Step | Command | Result |
|---|---|---|
| 1 File type | `python -I scripts/triage.py <file>` | PE / ELF / Mach-O · architecture · .NET or not |
| 2 header · section · import · export | `python -I scripts/pe_elf_info.py <file>` (`--limit 0` shows everything · `--json` keeps it for comparing) | DLLs or .so files used · functions called · functions exposed to others |
| 2b who signed a PE | `python -I scripts/authenticode_certs.py <file>` (`--json`) | Certificates embedded in the Authenticode signature (subject · issuer · serial · validity), signer digest, and whether a timestamp is present · shows only, never verifies · certificates inside the timestamp token are not listed · "no Authenticode signature" can still mean catalog-signed (Windows system files) |
| 3 strings | `python -I scripts/triage.py <file> --pattern '<regex>'` such as `https?://` or `select .* from` | URLs · SQL · error messages (secrets are masked) |
| 4 disassembly of the spot of interest | `objdump -d --start-address=0x… --stop-address=0x… <file>` | Assembly for that range only (long output; write it to a file) |
| 5 pseudo-C | Ghidra headless (section 3) | Readable functions; names are lost if there are no symbols |

Imports tell you a lot without decompiling:

| Import seen | What it tells you |
|---|---|
| `WINHTTP` · `WININET` · `ws2_32` · `libcurl` · `libssl` | Goes out to the network |
| `bcrypt` · `ncrypt` · `crypt32` · `libcrypto` | Encryption · certificates |
| `advapi32!Reg*` | Reads and writes the registry |
| `sqlite3_*` · `odbc32` | Database |
| `mscoree.dll` only | It is .NET; go to section 2 |

- Addresses and pseudocode are analysis results, not the original source.
- No imports or symbols does not mean no calls (they may be loaded at runtime with `LoadLibrary` / `dlopen`, or stripped). Record it as an unknown.
- For PE delay-load imports, the script does not list names yet; it only says they exist. Use `objdump -p` to go further.
- For Mach-O, the script reads only the header and linked dylibs. Use Ghidra for imports and exports.

## 2 · .NET

- Look at the structure first with `python -I scripts/dotnet_meta.py <dll>`. It lists referenced assemblies · classes · methods · P/Invoke (`Type.method -> dll!name`) · resources. `--strings` shows user strings with secrets masked. Nothing to install. It does not support `#-` metadata with pointer tables.
- For readable C# code use `ilspycmd` (command in SKILL.md section 5.1). You get code almost equal to the original, with all SQL; only comments and variable names are lost.
- A `.pdb` placed alongside restores file names and line numbers. `.dll.config` holds settings (and often secrets; report names only).
- ASP.NET MVC with precompiled views: `.cshtml` comes back as a class under `<Assembly>.Views.<Controller>`.
- Xamarin or .NET for Android: the C# code is in the APK's `assemblies/*.dll` (sometimes LZ4-compressed, starting with `XALZ`). Extract that, not `classes.dex`.
- **NativeAOT** compiles to machine code, so .NET decompilers do not work. `pe_elf_info.py` will say `dotnet: False` even though strings contain .NET namespace names. Analyze it as native (sections 1 and 3). Recovered types are not the original C#.
- A single-file bundle (one exe holding dlls) must be extracted first. `python -I scripts/dotnet_bundle.py App.exe` lists the entries (bundle header 2.0 or 6.0, name, type, size, compressed or raw) and `--extract <name> --out _to_delete/re/<ชื่อ>/bundle` writes one entry, refusing names that leave the folder entries that inflate past their stated size, and entries that claim more than 256 MiB unless `--max-mib N` raises the ceiling; `ilspycmd -d -o <out> App.exe` does the same when ilspycmd is installed. If triage finds an obfuscator, stop and tell the user first. An obfuscated assembly gives only the outline; say so plainly.
- Common `ilspycmd` options: one type → `-t Namespace.TypeName` · IL instead of C# → `-il` · class list → `-l c` · dependencies in another folder → `-r <folder>` (checked against the ICSharpCode.ILSpyCmd README 2026-10-23).
- ReadyToRun still has IL, so it decompiles normally. A trimmed build drops unused members, so missing code does not mean it never existed. (These 2 points come from general .NET documentation and have not been checked against ILSpy.)

## 3 · Ghidra headless

Use when steps 1–4 cannot answer the question. The user installs Ghidra and the JDK it needs (SKILL.md section 5). Read the JDK version from `Ghidra/application.properties` (`application.java.min`): Ghidra 12.1.4 needs JDK 21, Ghidra 12.2 needs JDK 25. The export script below ran on Ghidra 12.1.4 with JDK 21.0.7 on a small gcc-built Windows `.exe` on 2026-12-16; it was not run on ELF or Mach-O (`ยังไม่ได้ตรวจ`).

```bash
# Windows: support\analyzeHeadless.bat through `cmd /c`; in Git Bash set MSYS_NO_PATHCONV=1
# The project folder path must not contain "&". Temporary project, deleted at the end; the target file is not modified.
<ghidra>/support/analyzeHeadless <project-dir> tmp -import <file> \
  -scriptPath <skill>/scripts/ghidra -postScript ExportSummary.java <out.json> [<function address>] -deleteProject
```

- `scripts/ghidra/ExportSummary.java` writes one JSON file with fixed keys: `functions` (name · entry · size), `imports` (library · name), `strings` (address · value · `refs`, the functions that reference it), and `pseudoC` only when a function address is given as the second argument. Run it once without an address for the lists, then once per function you need. Never export pseudo-C for the whole file; it is too long to read.
- `scripts/ghidra/ExportXrefs.java <out.json> [--depth N] <name or hex address>...` writes, per function: `callers` and `callees` (name · entry · call site · `depth`, external callees with their library), `refs_to` (non-call references to the function) and `refs_from` (data references, with the string value when it points at a string). `--depth` (default 1) walks callers and callees N levels. A name or address that matches no function gives an entry with `error` instead of stopping the run. Ran on Ghidra 12.1.4 with JDK 21 on a gcc-built Windows `.exe` on 2026-12-21. Use it to answer "who calls this and what does it call" without reading pseudo-C for every neighbour.
- On Windows, a working folder whose path holds `&` or spaces breaks `cmd /c analyzeHeadless.bat`: put the Ghidra project in a plain folder such as `%TEMP%\ghproj`, or pass 8.3 short paths (`for %I in ("<path>") do @echo %~sI`).
- Always read pseudo-C against the disassembly before citing a function in the report, because the decompiler can guess types and collapse code wrongly. The disassembly is what actually runs. (Idea from ghidra-headless in trailofbits/skills-curated (CC-BY-SA), rewritten in our own words.)
- Check the imports in the JSON against `pe_elf_info.py` (same library and name). A difference is an unknown to list.
- Check whether Ghidra · IDA · Hopper exist with `node scripts/check-tools.mjs --target native`.
- ELF addresses are virtual addresses, not file offsets. Never add the image base yourself.
- For an untrusted target, run Ghidra inside a container (`infra-and-deploy`), because Ghidra's parser reads the file with the user's privileges.
- IDA · Hopper · Binary Ninja may be used instead only under the user's own license, opened read-only, never saving over the file.

## 4 · Packed files and special languages

| What you see | It means | What to do next |
|---|---|---|
| Sections named `UPX0` `UPX1` · a section with raw size 0 but large virtual size | Packed | Record the identity of the original file and the unpacked file separately · unpacking the stub does not mean you have the real program · ask the user before unpacking |
| `.gopclntab` (script says `Go binary`) · string `go1.` | Go | Function names remain in pclntab · recent Ghidra versions can read them · `python -I scripts/go_buildinfo.py <file>` prints the Go version, main module, dependencies and build settings from the file without running it (Go 1.18 and newer; matches `go version -m` on 4 test builds) · GoReSym is archived (read-only) |
| Any dynamic ELF | Libraries it loads | `python -I scripts/pe_elf_info.py <file> --deps` prints DT_NEEDED, SONAME, RPATH/RUNPATH, the interpreter and the GNU symbol versions it needs (matched `readelf -d -l -V` on 4 Debian binaries on 2026-12-17); it reads the file and never runs `ldd`, which can execute the target |
| String `/rustc/` · `.cargo/registry` | Rust | Crate names come from paths in strings · no `.dep-v0` section does not mean no dependencies |
| File with no header (firmware) | Raw binary | Need the architecture and entry point first; infer them per [firmware](firmware.md) section 2 or the device documentation and label the guess `อนุมาน` · for an image with several parts see [firmware](firmware.md) |
| `.wasm` | WebAssembly | WABT (`wasm2wat`) installed by the user · WAT is not the original source |

## 5 · Compare two builds

1. Run `python -I scripts/pe_elf_info.py <build> --json > <build>.json` on both builds, then `python -I scripts/diff_info.py old.json new.json`. It prints sections, imports and exports that were added, removed or changed. This is the cheap first pass: it shows where the builds differ, not why. Compare the same format and architecture (the script warns when the format differs).
2. For changes inside functions, the user installs one of: ghidriff (GPL-3.0, command line on top of Ghidra), BinDiff (Apache-2.0; newest release v8 from 2023-09-25) or Diaphora (AGPL-3.0, plugin for IDA or Ghidra).
3. A changed function is a suspect, not yet the cause. Label it `จากแหล่ง` for "it changed" and `อนุมาน` for "this is the fix", and point to both builds' SHA-256.

## 6 · Hardening check

Report each item as มี · ไม่มี · `ยังไม่ได้ตรวจ`. For PE and ELF, `python -I scripts/pe_elf_info.py <file> --hardening` prints each item as enabled · disabled · unknown (with the reason), reading the file only; map enabled → มี, disabled → ไม่มี, unknown → `ยังไม่ได้ตรวจ`. A PE with `Authenticode: not embedded` may still be catalog-signed. Mach-O is not supported yet, so read its bits from the official spec, not from memory:

| Item | PE (Windows) | ELF (Linux) |
|---|---|---|
| Non-executable stack and data (NX · DEP) | `NX_COMPAT` in DllCharacteristics | `PT_GNU_STACK` without the execute flag |
| Address randomisation (ASLR · PIE) | `DYNAMIC_BASE` (and `HIGH_ENTROPY_VA` on 64-bit) | file type `ET_DYN` for an executable |
| Control-flow protection | `GUARD_CF` (CFG) | — |
| Read-only relocations (RELRO) | — | `PT_GNU_RELRO`, and `BIND_NOW` in `DT_FLAGS` for full RELRO |
| Stack canary | — | an import of `__stack_chk_fail` |

Spec pages: Microsoft PE format (learn.microsoft.com/windows/win32/debug/pe-format) · the ELF gABI and your platform's ABI supplement.

## 7 · iOS apps from the App Store

An `.ipa` downloaded from the App Store is encrypted (FairPlay). Decrypting it counts as bypassing DRM under SKILL.md section 2, so never do it. Work only from a build the app's owner supplies unencrypted, and say so in the authorization record.
