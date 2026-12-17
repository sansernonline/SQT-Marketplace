# What a shipped build gives away · reverse-engineering

Open from SKILL.md section 7 when the question is "what did we ship by mistake?". Run it only on a build the user owns. Each check keeps its id so reports can be compared over time. End every check with `ผ่าน` · `ไม่ผ่าน` · `ยังไม่ได้ตรวจ`; a check that was not run stays in the report as `ยังไม่ได้ตรวจ`, never as a pass. For a secret, report only the rule id and location, never the value.

| id | Platform | Check | How |
|---|---|---|---|
| RX-JS-1 | Electron · web | Source maps shipped (`*.map` or `sourceMappingURL`) | `sourcemap_list.py` · `asar_extract.py list` |
| RX-JS-2 | Electron | DevTools or `--inspect` left reachable · fuses that allow it | `python -I scripts/electron_fuses.py <app exe>` · [runtime-observation](runtime-observation.md) section 4 |
| RX-JS-3 | Electron · web | Keys, tokens or internal URLs in the bundle | `triage.py <file> --pattern '<regex>'` for words such as api key, secret, token, staging |
| RX-NET-1 | .NET | `.pdb` files or `*.config` with connection strings beside the binaries | `triage.py` reports them |
| RX-NET-2 | .NET | Debug build (`DebuggableAttribute`) | `dotnet_meta.py` |
| RX-AND-1 | Android | `android:debuggable` · `allowBackup` · cleartext traffic allowed | `apk_inventory.py` |
| RX-AND-2 | Android | Test or staging hosts in strings and resources | `triage.py --pattern` on the extracted APK |
| RX-NAT-1 | Native | Symbols or debug sections left in a release build | `pe_elf_info.py` |
| RX-NAT-2 | Native | Hardening switched off | [native-binaries](native-binaries.md) section 6 |
| RX-ANY-1 | Any | Bytes after the end of the container (an overlay) | SKILL.md section 6, accounted bytes |

Write the result as a table of id · result · evidence id, then list the `ไม่ผ่าน` rows first with what to change in the build.
