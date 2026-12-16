# Visual Basic 6 programs (static reading only)

Use for a VB6 `.exe`, `.dll` or `.ocx` with no source. Read it from the file; do not run it (SKILL.md rules on running targets apply). Every technical fact below has a source in the Sources section, and a line marked `(ยังไม่ได้ตรวจ)` has none yet.

## 1 · Is it VB6?

| Sign | What it means | Source |
|---|---|---|
| Imports `MSVBVM60.DLL` (VB5 uses `MSVBVM50`) | The program needs the VB runtime | S1 · S2 |
| Imports `ThunRTMain` from that DLL | Startup hands the runtime a pointer to a VB header | S3 |
| A header starting with the 4 bytes `VB5!` (the comment in one open-source reimplementation says the same string is used by VB6) | The header the runtime reads: runtime build, language DLL, Sub Main pointer, project data, form count | S3 |

Run `scripts/pe_elf_info.py` first. If the import list shows `MSVBVM60.DLL`, treat the rest of this page as the plan. Then find the `VB5!` bytes with `scripts/triage.py` or a hex search. Field offsets come from S3, which is an unofficial source (`ยังไม่ได้ตรวจ` against a real compiled file).

## 2 · P-code or native

VB5 and VB6 can compile either way, and both still need the runtime (S2). Older VB versions produced P-code that is interpreted at run time (S2). Which of the two a given file uses, how to tell from the bytes, and what a native decompiler shows for each: `(ยังไม่ได้ตรวจ)`, no source opened.

## 3 · Interface versus method body

Keep two kinds of evidence apart, because they answer different questions.

| Kind | Where it lives | Answers |
|---|---|---|
| Interface | The type library (TYPELIB resource) of the file | Names, parameters and return types of public classes and methods |
| Body | Code in the file, reached through the project data | What a method really does |

A name in the type library proves a method exists. It does not prove the method does what the name says. Write each as its own row in the evidence ledger.

## 4 · Reading rules

- A helper name such as `__vbaStrCopy` is a guess until a signature or a runtime export confirms it. Mark it `อนุมาน` and write the evidence it rests on. An unconfirmed name goes in the Unknowns table.
- Do not load or register an `.ocx` or `.dll` just to see its declarations. Loading a library through `LoadTypeLib` loads the DLL or executable file, and with a bare file name it also registers the library (S4). Read the TYPELIB resource from the bytes instead.
- A VARIANT is a `vt` field, three reserved WORDs, then a union of value members of different sizes: 2-byte `iVal`, 4-byte `lVal`, 8-byte `dblVal` (S5). When the code writes only one narrow member, do not assume the other bytes were cleared or set. Check the stores in the disassembly before you write the behaviour.
- A VARIANT Boolean holds `0xFFFF` for true and `0` for false, and no other value is valid (S5). A compare against `1` in the code is therefore worth a second look.
- Third-party OCX controls have their own vendors. The support page says Microsoft cannot support them (S1), so the spec records them as external dependencies.

## 5 · Hand-off

For rebuilding, give the developer a behaviour spec with the type-library names as the public contract and the observed method bodies as the rules, using `legacy-spec-recovery`. Never ship copied decompiler output.

## Sources (opened 2026-12-16)

- S1 Microsoft, Support Statement for Visual Basic 6.0: https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-basic-6/visual-basic-6-support-policy (lists `msvbvm60.dll` as a runtime file; says the runtime is 32-bit only; third-party OCX not supported)
- S2 Wikipedia, Visual Basic (classic), section Performance: https://en.wikipedia.org/wiki/Visual_Basic_(classic) ("VB 5 and 6 can compile code to either native or P-Code but the runtime is still required"; runtime is `MSVBVM50.DLL` or `MSVBVM60.DLL`)
- S3 cocus/openmsvbvm, `openmsvbvm/vba_structures.h` and `openmsvbvm/dllmain.cpp` (open-source reimplementation, not Microsoft): https://github.com/cocus/openmsvbvm (`struct VBHeader`, `szVbMagic` "VB5! String", `ThunRTMain(struct VBHeader*)`)
- S4 Microsoft, LoadTypeLib: https://learn.microsoft.com/en-us/windows/win32/api/oleauto/nf-oleauto-loadtypelib
- S5 Microsoft, VARIANT structure: https://learn.microsoft.com/en-us/windows/win32/api/oaidl/ns-oaidl-variant
