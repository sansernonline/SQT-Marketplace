# ติดตั้งกฎประจำตัวลง ~/.claude/ — รันครั้งเดียวต่อเครื่อง
# ใช้ (จากรากของ repo):  powershell -ExecutionPolicy Bypass -File .\scripts\install\install-global-rules.ps1

$ErrorActionPreference = "Stop"
$src  = Join-Path $PSScriptRoot "CLAUDE.global.md"
$dest = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME ".claude" }
$file = Join-Path $dest "CLAUDE.md"

New-Item -ItemType Directory -Force -Path $dest | Out-Null

if (Test-Path $file) {
    $backup = Join-Path $dest ("CLAUDE.md.bak-" + (Get-Date -Format "yyyy-MM-dd-HHmmss"))
    Copy-Item $file $backup
    Write-Host "สำรองไฟล์เดิมไว้ที่ $backup"
}

Copy-Item $src $file -Force
Write-Host "ติดตั้งแล้ว -> $file"

# แถบล่าง (status line) ของ superuser · ไม่ทับ status line ของคนอื่น · ไม่มี node = ข้าม
if (Get-Command node -ErrorAction SilentlyContinue) {
    & node (Join-Path $PSScriptRoot "install-statusline.mjs")
} else {
    Write-Host "ไม่พบ node · ข้ามการติดตั้งแถบล่าง (ดู docs/plugins/superuser/statusline.md)"
}
Write-Host "เปิด Claude Code ใหม่ หรือพิมพ์ /memory เพื่อตรวจ"
