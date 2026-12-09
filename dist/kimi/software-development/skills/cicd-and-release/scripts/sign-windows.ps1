<#
Signs Windows release files with a .pfx, adds a timestamp, then prints who signed each file.
  .exe .dll .msi .ps1 -> Set-AuthenticodeSignature (built into Windows)
  .msix .appx         -> signtool from the Windows SDK, which must be on PATH, because PowerShell cannot sign packages

Password: env SIGN_PFX_PASSWORD in CI (from the secret store), otherwise a prompt.
Stops with an error when a file gets no timestamp, since that signature dies with the certificate.

Example:
  .\sign-windows.ps1 -Path .\out\app.exe, .\out\setup.msi -PfxPath C:\keys\square-tech-solutions-co-ltd-codesign.pfx
#>
param(
    [Parameter(Mandatory)] [string[]] $Path,
    [Parameter(Mandatory)] [string] $PfxPath,
    [string] $TimestampServer = 'http://timestamp.digicert.com'
)
$ErrorActionPreference = 'Stop'
$store = 'Cert:\CurrentUser\My'

$password = if ($env:SIGN_PFX_PASSWORD) {
    ConvertTo-SecureString $env:SIGN_PFX_PASSWORD -AsPlainText -Force
} else {
    Read-Host 'Password for the .pfx file' -AsSecureString
}

# Load the key into the user store for this run only, so no password goes on a command line.
# Only what this run added is removed afterwards, key included, in every user store
# (Windows can keep a public copy in a second store).
function Get-UserCerts { @(Get-ChildItem Cert:\CurrentUser -Recurse | Where-Object Thumbprint) }
$before = @(Get-UserCerts | ForEach-Object PSPath)
$imported = @(Import-PfxCertificate -FilePath $PfxPath -Password $password -CertStoreLocation $store)
$ours = @($imported | ForEach-Object Thumbprint)
function Get-Added { @(Get-UserCerts | Where-Object { $ours -contains $_.Thumbprint -and $before -notcontains $_.PSPath }) }
try {
    $cert = $imported | Where-Object HasPrivateKey | Select-Object -First 1
    if (-not $cert) { throw "No private key in $PfxPath" }
    foreach ($file in $Path) {
        if ($file -match '\.(msix|appx|msixbundle|appxbundle)$') {
            $signtool = (Get-Command signtool -ErrorAction SilentlyContinue).Source
            if (-not $signtool) { throw "signtool not found on PATH. Install the Windows SDK to sign $file" }
            & $signtool sign /fd SHA256 /sha1 $cert.Thumbprint /tr $TimestampServer /td SHA256 $file
            if ($LASTEXITCODE -ne 0) { throw "signtool failed on $file" }
        } else {
            $result = Set-AuthenticodeSignature -LiteralPath $file -Certificate $cert `
                -HashAlgorithm SHA256 -TimestampServer $TimestampServer
            if (-not $result.SignerCertificate) { throw "Signing failed on ${file}: $($result.StatusMessage)" }
            if (-not (Get-AuthenticodeSignature -LiteralPath $file).TimeStamperCertificate) {
                throw "No timestamp on $file. Check that $TimestampServer is reachable, then sign again."
            }
        }
    }
} finally {
    foreach ($c in Get-Added) { Remove-Item -LiteralPath $c.PSPath -DeleteKey:$c.HasPrivateKey -ErrorAction Continue }
    foreach ($c in Get-Added) { Write-Warning "Still in the store, delete it in certmgr.msc: $($c.PSParentPath -replace '.*::') $($c.Thumbprint)" }
}

# On a machine that does not trust the certificate, Status is UnknownError or NotTrusted. That is expected.
# Packages are checked by signtool itself (/tr fails the run without a timestamp), so they are not listed here.
foreach ($file in $Path | Where-Object { $_ -notmatch '\.(msix|appx|msixbundle|appxbundle)$' }) {
    $sig = Get-AuthenticodeSignature -LiteralPath $file
    [pscustomobject]@{
        File        = $file
        Signer      = $sig.SignerCertificate.Subject
        Timestamped = [bool] $sig.TimeStamperCertificate
        Status      = $sig.Status
    }
}
