#!/usr/bin/env bash
# ติดตั้งกฎประจำตัวลง ~/.claude/ — รันครั้งเดียวต่อเครื่อง
# ใช้:  bash scripts/install/install-global-rules.sh
set -euo pipefail

src="$(cd "$(dirname "$0")" && pwd)/CLAUDE.global.md"
dest="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
file="$dest/CLAUDE.md"

mkdir -p "$dest"

if [ -f "$file" ]; then
  backup="$dest/CLAUDE.md.bak-$(date +%Y-%m-%d-%H%M%S)"
  cp "$file" "$backup"
  echo "สำรองไฟล์เดิมไว้ที่ $backup"
fi

cp "$src" "$file"
echo "ติดตั้งแล้ว -> $file"

# แถบล่าง (status line) ของ superuser · ไม่ทับ status line ของคนอื่น · ไม่มี node = ข้าม
if command -v node >/dev/null 2>&1; then
  node "$(cd "$(dirname "$0")" && pwd)/install-statusline.mjs"
else
  echo "ไม่พบ node · ข้ามการติดตั้งแถบล่าง (ดู docs/plugins/superuser/statusline.md)"
fi
echo "เปิด Claude Code ใหม่ หรือพิมพ์ /memory เพื่อตรวจ"
