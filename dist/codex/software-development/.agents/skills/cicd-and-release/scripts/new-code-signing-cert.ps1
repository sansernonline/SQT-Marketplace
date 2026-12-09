<#
Creates a self-signed code-signing certificate for one publisher, then exports:
  <name>-codesign.pfx  private key + certificate. Signing machine or CI secret store only, never git.
  <name>-codesign.cer  public part only. Install it on machines that should trust this publisher.

Password: env SIGN_PFX_PASSWORD if set, otherwise a prompt.

Example:
  .\new-code-signing-cert.ps1 -Publisher 'Square Tech Solutions Co., Ltd.' -OutDir C:\keys
#>
param(
    [Parameter(Mandatory)] [string] $Publisher,
    [string] $Country = 'TH',
    [int] $Years = 3,
    [string] $OutDir = '.'
)
$ErrorActionPreference = 'Stop'

# A name with a comma ("Co., Ltd.") must be quoted, or Windows splits it into two fields.
function Format-RdnValue([string] $value) {
    if ($value -match '[,+=<>#;"]') { return '"' + $value.Replace('"', '\"') + '"' }
    return $value
}
$name = Format-RdnValue $Publisher
$subject = "CN=$name, O=$name, C=$Country"

$cert = New-SelfSignedCertificate -Type CodeSigningCert -Subject $subject `
    -KeyAlgorithm RSA -KeyLength 3072 -HashAlgorithm SHA256 `
    -KeyExportPolicy Exportable -NotAfter (Get-Date).AddYears($Years) `
    -CertStoreLocation Cert:\CurrentUser\My

$slug = ($Publisher -replace '[^A-Za-z0-9]+', '-').Trim('-').ToLower()
$base = Join-Path $OutDir "$slug-codesign"
$inStore = "Cert:\CurrentUser\My\$($cert.Thumbprint)"
try {
    $password = if ($env:SIGN_PFX_PASSWORD) {
        ConvertTo-SecureString $env:SIGN_PFX_PASSWORD -AsPlainText -Force
    } else {
        Read-Host 'Password for the .pfx file' -AsSecureString
    }
    Export-PfxCertificate -Cert $cert -FilePath "$base.pfx" -Password $password | Out-Null
    Export-Certificate -Cert $cert -FilePath "$base.cer" | Out-Null
} finally {
    # The .pfx is now the only copy of the key. Leaving it in the store lets any program
    # running as this user sign files without the password. Runs on Ctrl+C too.
    Remove-Item $inStore -DeleteKey -ErrorAction Continue
    if (Test-Path $inStore) { Write-Warning "Key still in the store. Delete it in certmgr.msc: $($cert.Thumbprint)" }
}

# Subject is what an MSIX manifest Publisher must equal, character for character.
[pscustomobject]@{
    Subject    = $cert.Subject
    Thumbprint = $cert.Thumbprint
    NotAfter   = $cert.NotAfter
    Pfx        = "$base.pfx"
    Cer        = "$base.cer"
}
