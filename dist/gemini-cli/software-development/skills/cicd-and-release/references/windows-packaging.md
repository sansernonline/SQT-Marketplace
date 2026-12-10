# Packaging, signing and shipping a Windows desktop app

Open when a Windows app (WinUI 3, Windows Presentation Foundation (WPF), WinForms, Win32, a tray utility) must reach other people's PCs: how to package it, sign it, avoid the SmartScreen warning, update it and list it on winget. Every fact that changes over time has its page and check date; open the page again before you rely on it. Nothing here was run on a Windows machine on 2026-12-09, so say "not tried" in the report for any command you did not run.

**Contents**

- [1 · The one rule](#1--the-one-rule)
- [2 · Pick a path](#2--pick-a-path)
- [3 · MSIX and App Installer](#3--msix-and-app-installer)
- [4 · Code signing: who can use what](#4--code-signing-who-can-use-what)
- [5 · SmartScreen reputation](#5--smartscreen-reputation)
- [6 · Automatic updates](#6--automatic-updates)
- [7 · Tray apps (battery monitor, backup agent, floating dock)](#7--tray-apps-battery-monitor-backup-agent-floating-dock)
- [8 · winget](#8--winget)
- [9 · Pipeline](#9--pipeline)
- [10 · Check before sending](#10--check-before-sending)

## 1 · The one rule

Sign every file that leaves your machine, with the same publisher identity every release, and timestamp the signature. SmartScreen builds reputation on the signing identity and on file hashes, so changing identity each release throws the reputation away ([SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation) · page updated 2026-05-06 · checked 2026-12-09).

## 2 · Pick a path

| Situation | Path |
|---|---|
| New WinUI 3 app, or an app that needs package identity (notifications, background tasks, share targets, file-type associations) | MSIX package. WinUI 3 apps are packaged by default |
| Existing Win32 or WPF app with its own installer you must keep | Unpackaged, or "packaging with external location", which registers a small identity package next to the existing app |
| Small utility, no Store, auto-update wanted, no Windows-only features | Velopack installer (section 6), signed |
| Company-wide in an office with Microsoft Intune or Configuration Manager | MSIX for new apps (Microsoft's guidance) |
| App has a kernel driver, a service running as SYSTEM, or machine-wide Component Object Model (COM) registration | MSIX with external location, or keep the installer; plain MSIX does not support these |

Source: [packaged or unpackaged decision guide](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/packaging/) · page updated 2026-08-29 · checked 2026-12-09. The page does not discuss per-user versus per-machine install; for an installer that writes to Program Files, say which one you chose and why.

## 3 · MSIX and App Installer

- MSIX is the modern Windows package format: clean install and uninstall with no leftovers, and differential updates that download only changed 64 KB blocks ([MSIX overview](https://learn.microsoft.com/en-us/windows/msix/overview) · page updated 2026-10-12 · checked 2026-12-09). The page's "99.96% install success" figure is Microsoft's own claim, so do not repeat it as fact in our documents.
- Every MSIX package must be signed before it installs, and the certificate must chain to a root trusted on that device ([signing overview](https://learn.microsoft.com/en-us/windows/msix/package/signing-package-overview) · page updated 2026-04-15 · checked 2026-12-09). Use timestamping so the package stays valid after the certificate expires.
- To convert an existing installer without source code, use the MSIX Packaging Tool. To build from source, package from Visual Studio or the command line (the overview page links the Windows App SDK `winapp` command line tool; its commands are `ยังไม่ได้ตรวจ`).
- The publisher name in the package manifest must exactly match the subject name of the signing certificate, or signing fails with error 0x8007000B ([MSIX signing known issues](https://learn.microsoft.com/en-us/windows/msix/package/signing-known-issues) · page updated 2026-04-15 · checked 2026-12-09). Compare the two first when signing or installing fails.
- For testing, a self-signed certificate is free and works only on machines that trust it. It blocks installation for public users (code-signing-options page, section 4). Never ship it.
- App Installer (`.appinstaller`, an XML file, Windows 10 version 1709 and later) tells Windows where the app is and how to update it. Give users the `.appinstaller` file, not the package, and it can be fetched over https, http or smb. The `ms-appinstaller:` link scheme has been off by default since December 2023, so link straight to the `.appinstaller` file ([App Installer overview](https://learn.microsoft.com/en-us/windows/msix/app-installer/app-installer-file-overview) · page updated 2026-04-20 · checked 2026-12-09).

## 4 · Code signing: who can use what

The question "can a Thai company use Azure Artifact Signing?" and the question "does an EV certificate skip SmartScreen?" are the two a model most often answers from old memory. Both answers changed. Read the [code signing options page](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options) (updated 2026-11-10; checked 2026-12-09) for the price columns, and use the table below for the rest. Prices are not copied here, because the vendors change them.

| Option | Who can use it | SmartScreen | Notes (as of 2026-12-09) |
|---|---|---|---|
| Microsoft Store, MSIX | Worldwide | No warnings | Store re-signs the package after certification, free; you manage no certificate. Account: no registration fee for individual or company accounts when opened through the new flow at storedeveloper.microsoft.com; the legacy Partner Center flow may differ ([Open a developer account](https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account) · page updated 2026-10-29 · checked 2026-12-09). Store rules: `ยังไม่ได้ตรวจ` |
| Microsoft Store, MSI or EXE | Worldwide | No prompts during Store install | You sign the installer yourself with a certificate that chains to the Microsoft Trusted Root Program; Microsoft does not re-sign it |
| Azure Artifact Signing (renamed from Trusted Signing) | Organisations in a short list of countries; **Thailand is not on it** (see below) | Reputation builds over time; no instant trust | Needs a paid Azure subscription; free, trial and sponsored subscriptions are not supported |
| Organisation Validation (OV) certificate | Worldwide | Reputation builds over time | Since June 2023 the private key must live on a hardware security module (HSM) or hardware token. This is the route when Artifact Signing is closed to you |
| Extended Validation (EV) certificate | Worldwide | **Same as OV since 2024; no instant bypass** | Page: paying the EV premium only to avoid SmartScreen "is no longer justified" |
| SignPath Foundation | Qualifying open-source projects | OV level | Free; project must be open source |
| Self-signed | Anyone | Blocks public installs | Development or a managed enterprise only |
| Unsigned | Anyone | Strong SmartScreen block | Reputation restarts every version |

**Thailand and Artifact Signing.** Two Microsoft pages list different countries, so name both when you answer:

- Code signing options page, updated 2026-11-10: organisations in the USA, Canada, the European Union and the United Kingdom; individuals in the USA and Canada only.
- Artifact Signing [quickstart](https://learn.microsoft.com/en-us/azure/artifact-signing/quickstart), updated 2026-05-21: Public Trust certificates for organisations in the United States, Canada, the European Union, the United Kingdom, Australia, New Zealand, Japan, South Korea, Singapore, Switzerland, Norway and Israel; individuals in the United States or Canada. Its note says the geographic limits do not apply to Private Trust certificates.
- Thailand is on neither list, so a Thai company (Square Tech Solutions Co., Ltd. included) cannot onboard for Public Trust on 2026-12-09. The [FAQ](https://learn.microsoft.com/en-us/azure/artifact-signing/faq) (updated 2026-11-20) sends readers to the quickstart prerequisites for the country list. Microsoft has widened the list before, so re-open the quickstart before telling the owner "no".
- Private Trust certificates are not geo-limited, but whether they suit software given to the public is `รอยืนยัน`; do not recommend them for that without reading Microsoft's description.

A third-party page can say the opposite. Velopack's signing page (read 2026-12-09) says to "prefer an EV (or Azure Artifact Signing) certificate for instant reputation" and that EV certificates get instant SmartScreen reputation. Microsoft's pages above say that behaviour was removed in 2024. Follow Microsoft for what Windows does; use Velopack's page only for its command-line flags.

Order to propose for a Thai company, owner decides:

1. Store MSIX when a Store listing fits the product (no certificate to buy, no SmartScreen warning).
2. Otherwise an OV certificate on an HSM or hardware token, kept in a signing service or a build agent that is not a developer laptop.
3. Open-source project: apply to SignPath Foundation.

## 5 · SmartScreen reputation

From the SmartScreen page (updated 2026-05-06 · checked 2026-12-09):

- Two signals: publisher reputation (is the file signed, by whom) and file-hash reputation (has this exact file been downloaded by people without bad signs).
- A new signed file can still warn until its hash or certificate collects enough positive history. The prompt stops on its own after "several weeks and hundreds of clean installs from a wide audience"; there is no fixed number.
- Unsigned files start at zero for every new version. Signed files with the same identity carry reputation to the next release.
- Consumers have no form to submit a file for review. Only enterprise administrators can, through the Microsoft Security Intelligence portal.

What to tell the owner: expect a warning on the first releases, whatever certificate was bought (OV and EV behave the same). To shorten it, sign every build with one identity; shipping from one download URL is our suggestion (`อนุมาน`), not a Microsoft rule. The first release should be tried on a machine that has never seen the file, and the result written in the report.

## 6 · Automatic updates

| Route | Update mechanism | Notes |
|---|---|---|
| MSIX through the Store | The Store delivers updates (`ยังไม่ได้ตรวจ` on a current Microsoft page) | Nothing to build |
| MSIX with App Installer | You publish a new package and edit the `.appinstaller`; the new version is pushed to users | Settings in the update-settings page: `OnLaunch` needs Windows 10 version 1709, `HoursBetweenUpdateChecks` and `AutomaticBackgroundTask` need 1803, `UpdateBlocksActivation`, `ShowPrompt` and `ForceUpdateFromAnyVersion` need 1903 ([update settings](https://learn.microsoft.com/en-us/windows/msix/app-installer/update-settings) · checked 2026-12-09). Copy the XML from that page; it is not reproduced here |
| Velopack | The app checks a feed of static files (cloud storage or GitHub Releases) with the Velopack software development kit (SDK) and `vpk` builds the installer and update packages | Supports C#, Rust, JavaScript, C++ and Python; Java, Swift and Go are planned (docs home read 2026-12-08). Has a migration guide from Squirrel.Windows and Clowd.Squirrel ([Velopack docs](https://docs.velopack.io/)) |
| Squirrel.Windows | Older updater | Use only to keep an app that already has it; Velopack documents a migration path from it |

Velopack signing flags (page read 2026-12-09): `--azureTrustedSignFile <json>` signs with Artifact Signing without `signtool.exe` (not usable for a Thai company today); `--signParams "<signtool args>"` passes arguments to `signtool` without the `sign` word; `--signTemplate "<command>"` runs another tool such as AzureSignTool with `{{file}}`. Whether Velopack installs per user without administrator rights is `ยังไม่ได้ตรวจ`; its docs home page does not say.

An update channel is a place where a bad build reaches every user. Rollback: ship a fix with a higher version number rather than trying to go back (`อนุมาน` from the Android rule in `release-and-rollback`; the App Installer downgrade behaviour is `ยังไม่ได้ตรวจ`). For a staged rollout, see `release-and-rollback`.

## 7 · Tray apps (battery monitor, backup agent, floating dock)

- The notification-area icon in WinForms is `NotifyIcon`: set `Icon`, `Text` (tooltip) and the shortcut menu, and set `Visible = true` or nothing shows ([NotifyIcon](https://learn.microsoft.com/en-us/dotnet/api/system.windows.forms.notifyicon) · checked 2026-12-09). Whether to hide the icon (`Visible = false`) and dispose it on exit so no ghost icon stays is `ยังไม่ได้ตรวจ` on that page; do it and test it. WPF and WinUI 3 have no built-in equivalent that this skill has verified (`ยังไม่ได้ตรวจ`); use a maintained library and note which.
- Microsoft's Windows user-experience guide (written for Windows 7, last updated 2021-08-26, checked 2026-12-09) says: show an icon only when it carries useful, changing status or a notification; minimising to the notification area is "no longer recommended", and is acceptable only for a single-instance, long-running app whose icon shows status and where the user opts in; do it from the Minimize button, not Close; right-click menu order is Open (bold default), then toggles, then Options, then Exit; remove menu items that do not apply instead of greying them. It also says most icons are hidden by default and a program cannot promote its own icon.
- So for a tray utility: a setting "minimise to tray" that is off by default, one instance only, an Exit item in the menu, and the real close button actually quits.
- Start at sign-in: in MSIX, declare a startup task in the manifest (`desktop:StartupTask` with `TaskId`, `Enabled`, `DisplayName`). A packaged desktop app can set `Enabled` to true to enable startup behaviour on first launch ([startup task schema](https://learn.microsoft.com/en-us/uwp/schemas/appxpackage/uapmanifestschema/element-desktop-startuptask) · page updated 2026-06-17 · checked 2026-12-09). Users can still turn it off in Windows, so the app must run fine when it did not start at sign-in. Starting without the user's choice on install needs a restricted capability; ask the owner before using it. For an unpackaged app, the equivalent is a per-user registry Run key or a shortcut in the Startup folder (`ยังไม่ได้ตรวจ` against Microsoft's pages).
- A packaged desktop app that runs at medium integrity level (full trust) must declare the restricted capability `runFullTrust`; packaged COM servers need it too. Build the package to find out: `MakeAppx.exe` validates the manifest and reports the line and column if `runFullTrust` is missing but needed ([app capability declarations](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/app-capability-declarations) · page updated 2026-12-03 · checked 2026-12-09).

## 8 · winget

- winget (the Windows Package Manager) installs from a community repository, `microsoft/winget-pkgs` on GitHub. You submit a YAML manifest ([Submit packages](https://learn.microsoft.com/en-us/windows/package-manager/package/) · page updated 2024-11-22 · checked 2026-12-09).
- Singleton manifest fields (manifest page updated 2026-09-14): `PackageIdentifier` (`Publisher.Package`), `PackageVersion`, `PackageLocale`, `Publisher`, `PackageName`, `License`, `ShortDescription`, and per installer `Architecture`, `InstallerType`, `InstallerUrl`, `InstallerSha256`, plus `ManifestType` and `ManifestVersion`. Installer types the page lists: exe, msi, msix, inno, wix, nullsoft, appx, font. `wingetcreate new` builds the manifest.
- The hash must match the file at `InstallerUrl`, so a manifest is written after the release file is final, from that file.
- Policy ([repository policies](https://learn.microsoft.com/en-us/windows/package-manager/package/windows-package-manager-policies) · page updated 2026-08-30 · checked 2026-12-09): `InstallerUrl` must be the publisher's own release location, not a download site (1.1.4); the product must not weaken security, must not download and run code outside its stated function (1.2.1), and must not contain malware (1.2.2); it must be testable (1.3).
- Signature: neither the repository policies page nor the [Submit packages](https://learn.microsoft.com/en-us/windows/package-manager/package/repository) page (updated 2026-03-24) requires a code signature; every submission is run through several antivirus programs, including a Microsoft Defender scan during dynamic testing (checked 2026-12-09). Signing still matters for SmartScreen (section above).
- `winget validate <path-to-the-manifests>` checks a manifest before submitting (same Submit packages page · checked 2026-12-09). The installer `Scope` field is not on the manifest page read (`ยังไม่ได้ตรวจ` · open the full installer schema linked from it).

## 9 · Pipeline

Follow the one rule of this skill: build once, sign that artifact, promote the signed artifact.

1. Build the release configuration on a clean agent. Version number comes from a tag, the same everywhere (package version, file version, App Installer, winget).
2. Sign: every `.exe` and `.dll` you own, then the installer or MSIX, with a timestamp. With Artifact Signing, `signtool` works only with the Artifact Signing Client Tools; a plain Windows SDK `signtool` call does not (signing overview page).
3. Keep the signing key in an HSM, hardware token or signing service, and give the pipeline step the permission to sign, never the key file. Never commit a certificate or password; see section 6 of `SKILL.md`.
4. Verify on the output, not on the input: `signtool verify /pa /v <file>` on the signed file (`ยังไม่ได้ตรวจ` on a Windows agent), and install on a clean virtual machine.
5. Publish the signed file to the one download URL, then update the `.appinstaller`, the Velopack feed or the winget manifest.
6. Keep every released artifact for 30 days or more, per section 2 of `SKILL.md`.

## 10 · Check before sending

- [ ] Every shipped file and the installer are signed, with one identity, timestamped
- [ ] The signing choice names the source page and its date; a Thai company is not told to use Artifact Signing without re-reading the country list
- [ ] No advice says EV removes the SmartScreen warning
- [ ] The first release was installed on a clean machine, and what SmartScreen showed is in the report (or "not tried")
- [ ] Update path tested from the old version to the new one
- [ ] A tray app has an Exit item, a single instance, and "minimise to tray" is a setting
- [ ] The report says what ran on Windows and what did not
