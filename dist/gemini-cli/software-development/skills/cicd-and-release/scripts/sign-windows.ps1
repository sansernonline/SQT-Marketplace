<#
Signs Windows release files with a .pfx, adds a timestamp, then prints who signed each file.
  .exe .dll .msi .ps1 -> Set-AuthenticodeSignature (built into Windows)
  .msix .appx         -> signtool (Windows SDK), because PowerShell cannot sign packages

Password: env SIGN_PFX_PASSWORD in CI (from the secret store), otherwise a prompt.

Example:
  .\sign-windows.ps1 -Path .\out\app.exe, .\out\setup.msi -PfxPath C:\keys\square-tech-solutions-co-ltd-codesign.pfx
#>
param(
    [Parameter(Mandatory)] [string[]] $Path,
    [Parameter(Mandatory)] [string] $PfxPath,
    [string] $TimestampServer = 'http://timestamp.digicert.com'
)
$ErrorActionPreference = 'Stop'

$password = if ($env:SIGN_PFX_PASSWORD) {
    ConvertTo-SecureString $env:SIGN_PFX_PASSWORD -AsPlainText -Force
} else {
    Read-Host 'Password for the .pfx file' -AsSecureString
}

# Load the key into the user store for this run only, so no password goes on a command line.
$cert = Import-PfxCertificate -FilePath $PfxPath -Password $password -CertStoreLocation Cert:\CurrentUser\My
try {
    foreach ($file in $Path) {
        if ($file -match '\.(msix|appx|msixbundle|appxbundle)$') {
            $signtool = (Get-Command signtool -ErrorAction SilentlyContinue).Source
            if (-not $signtool) { throw "signtool not found. Install the Windows SDK to sign $file" }
            & $signtool sign /fd SHA256 /sha1 $cert.Thumbprint /tr $TimestampServer /td SHA256 $file
            if ($LASTEXITCODE -ne 0) { throw "signtool failed on $file" }
        } else {
            $result = Set-AuthenticodeSignature -FilePath $file -Certificate $cert `
                -HashAlgorithm SHA256 -TimestampServer $TimestampServer
            if (-not $result.SignerCertificate) { throw "Signing failed on ${file}: $($result.StatusMessage)" }
        }
    }
} finally {
    Remove-Item "Cert:\CurrentUser\My\$($cert.Thumbprint)" -ErrorAction SilentlyContinue
}

# On a machine that does not trust the certificate, Status is UnknownError or NotTrusted. That is expected.
foreach ($file in $Path) {
    $sig = Get-AuthenticodeSignature -FilePath $file
    [pscustomobject]@{
        File        = $file
        Signer      = $sig.SignerCertificate.Subject
        Timestamped = [bool] $sig.TimeStamperCertificate
        Status      = $sig.Status
    }
}
