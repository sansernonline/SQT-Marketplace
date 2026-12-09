# Windows apps: code signing, self-signed now and a real certificate later

Signing puts the publisher name inside every `.exe`, `.dll`, installer and script, and shows whether the file changed after the build. Start with a self-signed certificate when warnings are acceptable, and move to a certificate from a public certificate authority (CA) when outside customers must stop seeing them.

**Publisher name:** take it from the owner's defaults in `~/.claude/superuser-style.md`. If none is set, write `(รอยืนยัน · ผู้ใช้: publisher name as registered)` and carry on. Example value: `Square Tech Solutions Co., Ltd.`

## 1 · What users see

| Where | Self-signed, certificate not installed | Self-signed, certificate installed on that machine | Certificate from a public CA |
|---|---|---|---|
| File Properties → Digital Signatures | publisher name shows, marked not trusted | name shows, valid | name shows, valid |
| User Account Control (UAC) prompt when run as admin | "Unknown publisher" (อนุมาน) | publisher name (อนุมาน) | publisher name |
| SmartScreen on a downloaded file | "Windows protected your PC" (no reputation yet, อนุมาน) | may still warn (ยังไม่ได้ตรวจ) | warns less as downloads build reputation (อนุมาน) |
| MSIX install | **fails** until the certificate is in Local Machine → Trusted People | installs | installs |

So with a self-signed certificate the company name is inside every file, but the warning dialogs show it only on machines that trust the certificate.

## 2 · Make the certificate once

- Run `scripts/new-code-signing-cert.ps1 -Publisher '<name>' -OutDir <folder outside the repo>`. It quotes a name with a comma (`Co., Ltd.`), because an unquoted comma splits the name into two fields. It then removes the certificate and key from the Windows certificate store, including the public copy Windows also puts in Intermediate Certification Authorities, so the `.pfx` is the only copy.
- Use one certificate for every app of the same publisher, so each machine installs trust once.
- The `.pfx` holds the private key: store it in the CI secret store as base64, with the password as a separate secret · add `*.pfx` to `.gitignore` · back it up outside CI in at least 1 place.
- The `.cer` is public. It is the only file you hand to other machines.
- Note the expiry date in the project README. A timestamped signature stays valid after the certificate expires, but new builds need a new certificate.

## 3 · Sign in the build stage, once

- Sign in the same stage that builds the artifact, then promote the signed file (`SKILL.md` section 2). Do not re-sign per environment.
- Order: sign the inner `.exe` and your own `.dll` files first, then build the installer, then sign the installer (`.msi` · `setup.exe` · `.msix`).
- **Always add a timestamp** (`-TimestampServer` · `/tr`). Without it the signature stops being valid when the certificate expires.
- Run `scripts/sign-windows.ps1 -Path <files> -PfxPath <pfx>`. It takes the password from `SIGN_PFX_PASSWORD` or a prompt, signs, stops if a file gets no timestamp, removes the certificate and key it added to the store, and prints the signer of each file (packages are checked by `signtool` itself and not listed). Check that `Signer` holds the publisher name and `Timestamped` is `True`.
- MSIX: the `Publisher` in `Package.appxmanifest` must equal the certificate `Subject` exactly, field order included. Copy it from the output of the certificate script.

GitHub Actions example (Windows runner):

```yaml
- name: Sign
  shell: pwsh
  env:
    SIGN_PFX_BASE64: ${{ secrets.SIGN_PFX_BASE64 }}
    SIGN_PFX_PASSWORD: ${{ secrets.SIGN_PFX_PASSWORD }}
  run: |
    $pfx = Join-Path $env:RUNNER_TEMP 'codesign.pfx'
    [IO.File]::WriteAllBytes($pfx, [Convert]::FromBase64String($env:SIGN_PFX_BASE64))
    try { ./scripts/sign-windows.ps1 -Path out/app.exe, out/setup.msi -PfxPath $pfx }
    finally { Remove-Item $pfx -ErrorAction SilentlyContinue }
```

A pipeline that runs from an outsider's fork must not reach this step (`SKILL.md` section 6).

## 4 · Trust on company machines (optional)

- Install the `.cer` through Group Policy or Intune: **Trusted Publishers** plus **Trusted Root** for `.exe` and `.msi`, **Trusted People** for MSIX. Then UAC shows the company name (อนุมาน for `.exe` and `.msi`; the Trusted People rule for MSIX is from Microsoft Learn).
- A self-signed certificate in Trusted Root means that machine trusts anything this key signs. Guard the `.pfx` like a production password. Microsoft advises against Trusted Root for MSIX, so use Trusted People there.
- Customers outside the company will still see warnings. Say so in the install guide instead of asking them to install the certificate.

## 5 · Moving to a real certificate later

| Route | Fits a Thai company? | Note |
|---|---|---|
| Azure Artifact Signing (was Trusted Signing), public trust | not now | open only to organizations in the US, Canada, EU and UK (Microsoft Q&A, checked 2026-12-09) |
| OV certificate from a CA (DigiCert · Sectigo · GlobalSign and others) | yes (อนุมาน: these CAs sell OV to registered companies abroad; confirm with the CA before paying) | the private key must be made and kept in a hardware module: a USB token, an HSM or the CA's cloud signing service, never a `.pfx` (CA/Browser Forum code signing rules, in force since 2023-06-01, จากแหล่ง: DigiCert and Thales summaries checked 2026-12-09, baseline text not opened) |

- The name in a CA certificate comes from the company registration, so check that the registered English name matches the publisher name before ordering.
- Switching certificates changes only the signing secret. The scripts stay, except that `sign-windows.ps1` then needs `signtool` with the token or cloud key instead of a `.pfx`.
- **MSIX:** a new `Publisher` makes a new package identity, so the old install does not update in place (ยังไม่ได้ตรวจ: the package family name is built from Name and Publisher). Plan the switch before the first public MSIX release.

## Tested

Both scripts ran 2026-12-09 on Windows 11 Pro with Windows PowerShell 5.1 (ตรวจจริง): the signer of a `.ps1` and an `.exe` reads `CN="Square Tech Solutions Co., Ltd.", ...` with the comma intact, both carry a DigiCert timestamp, the signed `.exe` still runs, and no certificate or key file is left in any user store. Signing `.msi` and `.msix` was not tested (ยังไม่ได้ตรวจ).

## Check before done

- Every shipped `.exe`, own `.dll`, installer and script shows the publisher name in File Properties → Digital Signatures.
- Every signature has a timestamp.
- No `.pfx` and no password in git, logs or the build output.
- The release notes or install guide tell users which warning to expect.

Sources: `sources.md`, section "windows-code-signing".
