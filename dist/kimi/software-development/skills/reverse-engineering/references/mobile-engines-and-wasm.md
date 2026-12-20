# Mobile engines, WebAssembly and binary wire formats · reverse-engineering

Open when triage finds Flutter (`libapp.so`), React Native Hermes (`index.android.bundle`), Unity IL2CPP (`global-metadata.dat`), WebAssembly (`.wasm`), or raw Protobuf/gRPC payloads.

## 1 · Flutter (Dart AOT)
- `libflutter.so` is the engine; app logic lives in `libapp.so` (Android) or `App.framework/App` (iOS).
- Run `python -I scripts/mobile_runtime_info.py <libapp.so>` first to confirm the Dart AOT snapshot, Dart version hint, and `package:<app>/...` strings.
- For full class/function recovery, use **Blutter** (ARM64 Android `libapp.so` → Dart pseudocode + Frida script + IDA/Ghidra symbols; `https://github.com/worawit/blutter`) inside a throwaway container.

## 2 · React Native (Hermes bytecode)
- Check `assets/index.android.bundle` (Android) or `main.jsbundle` (iOS) with `python -I scripts/mobile_runtime_info.py <bundle>`.
- If `runtime` is `react-native-hermes`, record the bytecode version and disassemble with **hermes-dec** (`hbc-disassembler` / `hbc-decompiler`; `https://github.com/P1sec/hermes-dec`).

## 3 · Unity IL2CPP
- Locate `global-metadata.dat` (`assets/bin/Data/Managed/Metadata/` on Android or `Data/Managed/Metadata/` on desktop/iOS) and `libil2cpp.so` / `GameAssembly.dll`.
- Run `python -I scripts/unity_il2cpp_info.py <global-metadata.dat>` to verify the header magic (`0xFAB11BAF`), the metadata version and assembly hints. It prints the header tables only for versions 23–31, the range Il2CppDumper and Cpp2IL both read (source URLs beside `SUPPORTED_VERSIONS` in the script, read 2026-12-21); any other version exits 3 naming the version, and `--force` prints only magic, version, size and dll hints, because a header read with the wrong layout gives offsets that look right and are not. If magic does not match (exit 2 with `error:`), the metadata is encrypted or obfuscated — stop and log under `ค้างอยู่`.
- Follow up with **Il2CppDumper** (`https://github.com/Perfare/Il2CppDumper`) to produce `dump.cs` and Ghidra symbol scripts.

## 4 · WebAssembly (`.wasm`)
- Run `python -I scripts/wasm_info.py <file.wasm>` first for sections, imports, exports, and producer toolchain.
- To inspect function bodies, use **WABT** (`https://github.com/WebAssembly/wabt/releases`):
  - `wasm2wat <file.wasm> -o out.wat` (readable text format)
  - `wasm-decompile <file.wasm> -o out.dcmp` (C-like pseudo-code)
  - `wasm-objdump -x <file.wasm>` (detailed headers and relocations)

## 5 · Protobuf / gRPC payloads
- When `har_summary.py` or `blob_profile.py` shows `application/grpc` or `application/x-protobuf` binary bodies, run `python -I scripts/protobuf_wire.py <payload.bin>` to inspect field numbers, wire types, nested messages, and printable strings without needing `.proto` files.
- If a compiled binary embeds `.proto` descriptors (`FileDescriptorProto`), search for `.proto` strings with `triage.py --pattern '\.proto'` before hand-reconstructing field names.
