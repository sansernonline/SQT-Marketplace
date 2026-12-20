# Common app packaging patterns

Once you know how an app is packed, you can go straight to the layer you can read. Check this page before opening a decompiler. Every command here **only reads or extracts files**, except those marked **ask first** (see the permission table in `SKILL.md` §2).

## Mozilla apps (Firefox · Thunderbird)

- The full Windows installer is a **7-Zip SFX stub** (a small PE32 with 3 sections) with the app archive appended at the end. `7z x setup.exe` gives `core/` and `setup.exe`.
- `core/application.ini` — version · BuildID · source repository · SourceStamp (evidence of which source it was built from)
- `core/omni.ja` — a ZIP file (97 MB or more for Thunderbird) holding almost all of the app's JavaScript (`modules/` · `chrome/`) and the defaults (`defaults/pref/*.js`). Extract it with 7z, then Grep for the feature. `omni.ja` is often the cheapest route to a full answer.
- The large DLLs are the native layer: `xul.dll` (Gecko engine) · `nss3.dll`/`freebl3.dll` (cryptography) · `rnp.dll` (OpenPGP) · `libotr.dll` (chat encryption)
- `thunderbird.exe` is only a launcher stub.

## Electron / Node apps

- `app.asar` — an ASAR archive. Use `python -I scripts/asar_extract.py extract app.asar outdir` (see javascript-electron.md). Renderer-side JS is usually minified but still readable. A `.map` file (source map) may hold the original source (`scripts/sourcemap_list.py`).
- `resources/app/package.json` gives the app name · the start point · the dependency list.
- Native modules: `*.node` files (these are PE DLLs) — treat them as native binaries.

## .NET apps

- A PE with a CLI header (triage reports `.NET / managed PE`). `ilspycmd -p -o <out> <dll>` gives a C# project close to the original. Tried on real work: the logic matched, all SQL was present, and only the comments and local variable names were lost.
- A `.pdb` next to the dll restores the original file names and line numbers. A `.dll.config` holds settings (and often secrets).
- ASP.NET MVC with precompiled views: each `.cshtml` comes back as a class under `<Assembly>.Views.<Controller>`.
- Xamarin APK: the C# code sits in `assemblies/*.dll` inside the APK (sometimes LZ4-compressed as `XALZ`). Decompile these files, not `classes.dex`.
- Check whether it is a bundled or single-file deployment (it unpacks itself at run time). If so, extract it first.
- A P/Invoke declaration tells you which function in a native DLL the managed code calls.

## Android APK

- A ZIP. It holds `classes.dex` (Dalvik bytecode — `jadx` or `apktool` gives code close to Java) · `AndroidManifest.xml` (binary XML — `scripts/apk_inventory.py` can decode it, otherwise use `apktool` or `aapt2`) · `resources.arsc` · native libraries under `lib/`

## Common Windows installers

- 7-Zip SFX: extract with `7z x`
- NSIS: extract with `7z x` (triage finds the `NullsoftInstall` marker)
- MSI: **try `7z x file.msi` or `lessmsi x file.msi <out>\` first.** These only read the file and never call Windows Installer. `msiexec /a file.msi /qb TARGETDIR=<out>` (administrative install) is **ask first**, because it runs Windows Installer on the user's machine (say what you will run and on which file). For a file of unknown origin, run it only in `infra-and-deploy`.
- An MSI transform, or a stub that downloads the real payload later, may have no payload at all. Learn this at the start so you do not waste effort.

## Unknown data formats

For a file triage cannot name, such as an old program's own data file:

1. `python -I scripts/blob_profile.py <file>` prints the first bytes, entropy runs and strings with their offsets (`--json` to compare samples).
2. Look the first bytes up in the published spec of each candidate format, not from memory.
3. Profile 2-3 samples and compare them before naming any field: a field is `จากแหล่ง` only when it holds on every sample, otherwise `อนุมาน`.
4. Never present a guessed layout as parsed. Write the field map as a table of offset · length · meaning · label, and keep open fields as unknowns. ImHex or Kaitai Struct can hold the schema once it is stable.

## Python (PyInstaller)

- A PE or ELF whose strings mention Python and PyInstaller. First `python -I scripts/pyinstaller_toc.py <file>` lists the archive (name · type · compressed or not · sizes) and `--extract <name> --out _to_delete/re/<ชื่อ>/py` writes one entry and prints its `.pyc` header (Python version from the magic number); it never unmarshals or runs code, and it refuses entries that claim more than 256 MiB unless `--max-mib N` raises the ceiling. PyInstaller 2.0-era cookies are not tested yet. To pull everything, pyinstxtractor (GPL-3.0) extracts the archive into `.pyc` files; pycdc or decompyle3 turns them into source for the Python versions their READMEs list.
- `python -I scripts/triage.py <file>` notes a PyInstaller archive when it finds the cookie (magic `MEI\x0c\x0b\x0a\x0b\x0e`) in the last 64 KiB, and prints `python_version`, the Python library name and `pkg_length` from it. The cookie is only the entry point to the archive: extraction still needs pyinstxtractor.
- These tools read the file and do not run the target. Record the Python version the archive names, because it decides how much comes back.

## Java JAR

- A ZIP with `META-INF/MANIFEST.MF` (its `Main-Class` is the entry point). Decompile with Vineflower or CFR into `_to_delete/re/<ชื่อ>/`.
- To check a deployed JAR against the repo, run `compare_members.py` on the decompiled tree and the source, as for .NET.

## Linux, Python, VS Code and container packages

- `python -I scripts/package_list.py <file or OCI folder>` names the type from the content, not the extension, and lists without extracting or following links (`--json`):
  - **`.deb`**: control fields (Package · Version · Architecture · Depends), which maintainer scripts exist (`preinst` · `postinst` · …, the code that runs as root on install), and the `data.tar` file list.
  - **wheel**: name and version from `METADATA`, entry points, and the `RECORD` file list.
  - **VSIX**: the identity in `extension.vsixmanifest`, `main` and `activationEvents` from `extension/package.json`, and the file list.
  - **OCI image** (layout folder or `docker save` tar): manifests, the config (os · arch · Entrypoint · Cmd), and the layers with digest and size; `--layer-files` lists the files in each layer.
- A zstd-compressed member (common in newer `.deb` and image layers) is readable only on Python 3.14 or newer. On older Python the script names the member, says it could not read it, and keeps going, so treat that part as `ยังไม่ได้ตรวจ`.
- Checked 2026-12-21 with synthetic samples of all 4 types and one real wheel; no real `.deb`, VSIX or image yet (`ยังไม่ได้ตรวจ`).

## Organisation report files and ETL (Extract-Transform-Load) files

These are often the only place where the calculation formulas live. You do not need a decompiler at all.

| File | What it is | Layer you can read |
|---|---|---|
| `.rpt` Crystal Reports | OLE compound file | `strings` shows the SQL, table names and fields. For formulas, use Crystal Designer or export with RptToXml |
| `.pbix` Power BI | ZIP | `Report/Layout` is UTF-16 JSON (page and visual filters). Measures in `DataModel` need pbi-tools or Tabular Editor |
| `.dtsx` SQL Server Integration Services (SSIS) | XML | Search for `SqlCommand` · `ConnectionManager` · `DTS:ObjectName`. The package order is in the master package |
| `.rdl` SQL Server Reporting Services (SSRS) | XML | The `CommandText` of each dataset |
| `.mdb` / `.accdb` | Access database | Queries and VBA modules. Open with mdbtools or Access |
