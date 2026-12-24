#!/usr/bin/env bash
# อัปเดตปลั๊กอินของ SQT-Marketplace ให้ทุกเครื่องมือในคำสั่งเดียว (Claude CLI · Claude Desktop · Antigravity · Gemini · Kimi · Codex · Hermes · ChatGPT)
# ใช้ (จากรากของ repo):
#   bash scripts/install/update-all-plugins.sh --dry-run
#   bash scripts/install/update-all-plugins.sh
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec node "$HERE/update-all-plugins.mjs" "$@"
