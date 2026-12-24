# อัปเดตปลั๊กอินของ SQT-Marketplace ให้ทุกเครื่องมือในคำสั่งเดียว (Claude CLI · Claude Desktop · Antigravity · Gemini · Kimi · Codex · Hermes · ChatGPT)
# ใช้ (จากรากของ repo):
#   powershell -ExecutionPolicy Bypass -File scripts/install/update-all-plugins.ps1 --dry-run
#   powershell -ExecutionPolicy Bypass -File scripts/install/update-all-plugins.ps1

$ErrorActionPreference = "Stop"
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw "ไม่พบคำสั่ง node ใน PATH — ติดตั้ง Node.js 18 ขึ้นไปก่อนรันสคริปต์นี้"
}
& node (Join-Path $PSScriptRoot "update-all-plugins.mjs") @args
exit $LASTEXITCODE
