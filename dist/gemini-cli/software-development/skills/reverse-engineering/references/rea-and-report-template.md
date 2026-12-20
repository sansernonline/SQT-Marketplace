# REA container guard and report templates · reverse-engineering

Moved from `SKILL.md` sections 5.2 and 8 so the core skill file stays under 20 KB after context compaction.

## 1 · REA, only when a container already runs it

REA (Reverse Engineer Anything · MIT · `https://github.com/morluto/rea` · npm `rea-agents`) is an MCP server with 65 tool folders under `src/` (Ghidra · Frida · jadx · CDP browser · firmware · Unity · WASM · counted 2026-12-15). This kit does not copy it and does not need it for the routes in `SKILL.md` section 4, because a copy would have to track every REA release. Use it only when all of these hold:

- Its server (`rea`) is already connected in this session from a container or sandbox someone built on purpose, never installed on the user's own machine by you.
- The launch line names one exact version (for example `npx -y rea-agents@7.0.0 mcp`, seen 2026-12-15), never `@latest` or no version. Read the version from the container's MCP config or build file; if you cannot see it, or it differs from the version the container was built with, ask the user before use.
- `SKILL.md` section 2 still holds for every REA tool: anything that runs the target, attaches to a process, drives a browser or changes a device needs the user's yes as section 2 says (one yes per written run plan inside a network-off throwaway container, each time anywhere else), and every finding goes in the ledger with its label.

With no REA connected, use the scripts in `SKILL.md` section 4 and the tools in section 5, and name the route you used in the report.

## 2 · Report format (Thai, for the user)

```markdown
# <เป้าหมาย> — <ฟีเจอร์> ทำงานอย่างไร

**เป้าหมาย:** <ไฟล์ · รุ่น · SHA-256> · **มีสิทธิ์เพราะ:** <เหตุผล> · **เป้าของงาน:** อธิบาย | กู้ | สร้างใหม่ · **ขอบเขต:** <ขั้นที่ตกลง>

## ทำงานอย่างไร
<เรื่องเล่า: A เรียก B เก็บที่ C มี D เป็นด่าน>

## หลักฐาน
| # | ข้อสรุป | หลักฐาน (E-id · ไฟล์ · ตำแหน่ง) | ป้าย |
|---|---|---|---|

## สิ่งที่ยังไม่รู้
| ยังไม่รู้อะไร | ต้องมีอะไรถึงจะตอบได้ |
|---|---|

## ความลับที่เห็น
<ชื่อและตำแหน่งเท่านั้น · ควรเปลี่ยนไหม>

## ผลที่ส่งมอบ
<ไฟล์ที่แกะได้อยู่ที่ไหน · สร้างใหม่แล้วตรวจอย่างไร>
```

For work that needs separate documents by evidence layer, use the templates in `templates/`:

| Template | Use when |
|---|---|
| [`codebase-map`](../templates/codebase-map.md) | You only read the recovered code and have not run it · every row has "confirmed from file:line" |
| [`api-inventory`](../templates/api-inventory.md) | You watched the system run (HAR · pcap · proxy) · always has the sections for permitted scope and secrets found |
| [`system-map`](../templates/system-map.md) | You analysed a built artifact against code or other documents |
| [`change-proof`](../templates/change-proof.md) | You changed a system you extracted and must prove only the intended parts changed · hashes of every file and the existing behaviour that must not break |

Before closing, go back over every question and label it `ตอบแล้ว` (answered) · `ตอบบางส่วน` (partly answered) · `ยังไม่ได้คำตอบ` (not answered). Never call the work done while items remain open.
