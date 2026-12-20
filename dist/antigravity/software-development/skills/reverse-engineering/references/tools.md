# Tools that are not on the machine · reverse-engineering

Open from SKILL.md section 5 when you must tell the user which tool to install.

| Tool | Used for | Install from (official) | Needs first |
|---|---|---|---|
| Ghidra | native decompile · headless analysis | github.com/NationalSecurityAgency/ghidra/releases | JDK 21 (adoptium.net) |
| jadx | DEX → Java | github.com/skylot/jadx/releases | Java 11 or later |
| apktool | decode APK resources and manifest | apktool.org | Java 8 or later |
| `aapt2` · `apksigner` | read the manifest · view the APK certificate | Android SDK Build-Tools (developer.android.com/tools) | — |
| `ilspycmd` | .NET → C# | `dotnet tool install ilspycmd` from nuget.org (ICSharpCode) into the work folder | A matching .NET SDK |
| Wireshark · tshark | read pcap files | wireshark.org | — |
| mitmproxy | capture a test app's traffic through a proxy (must ask) | mitmproxy.org | — |
| adb | control an Android device (must ask) | Android SDK Platform-Tools (developer.android.com/tools) | — |
| Binwalk · Unblob | find and extract sections in firmware | github.com/ReFirmLabs/binwalk · unblob.org | Linux or WSL |
| Playwright Core | drive a browser through agreed steps (must ask) | playwright.dev, installed in the project | Chrome or Edge |
| 7-Zip | extract installers and archives | 7-zip.org | — |
| capa · FLOSS | what a native file can do · hidden strings, before Ghidra | github.com/mandiant/capa/releases · github.com/mandiant/flare-floss/releases | — |
| Detect It Easy (`diec`) | name the packer, protector or compiler | github.com/horsicq/Detect-It-Easy/releases | — |
| YARA-X (`yr`) | match YARA rules the user supplies or writes | github.com/VirusTotal/yara-x/releases | — |
| ghidriff · BinDiff · Diaphora | compare two builds of one binary | github.com/clearbluejar/ghidriff (GPL-3.0) · github.com/google/bindiff (Apache-2.0) · github.com/joxeankoret/diaphora (AGPL-3.0) | Ghidra or IDA |
| Cpp2IL · blutter · hermes-dec | Unity il2cpp · Flutter `libapp.so` · React Native Hermes bytecode | github.com/SamboyCoding/Cpp2IL · github.com/worawit/blutter · github.com/P1sec/hermes-dec (AGPL-3.0: run as an outside tool, never copy its code into ours) | — |
| Vineflower · CFR | Java `.jar` → source | github.com/Vineflower/vineflower · github.com/leibnitz27/cfr | Java |
