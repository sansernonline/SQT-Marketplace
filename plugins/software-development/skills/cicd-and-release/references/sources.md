# Sources · jenkins-pipeline

### Checked 2026-10-27

- Jenkins: [Pipeline Syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) · [Using a Jenkinsfile](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/) · [Shared Libraries](https://www.jenkins.io/doc/book/pipeline/shared-libraries/) · [Pipeline Development Tools](https://www.jenkins.io/doc/book/pipeline/development/) · [Security advisories](https://www.jenkins.io/security/advisories/) · [input step](https://www.jenkins.io/doc/pipeline/steps/pipeline-input-step/)
- Plugins: [Credentials Binding](https://plugins.jenkins.io/credentials-binding/) · [Kubernetes](https://plugins.jenkins.io/kubernetes/) · [MCP Server](https://plugins.jenkins.io/mcp-server/) · [plugin-installation-manager-tool](https://github.com/jenkinsci/plugin-installation-manager-tool)
- Helm: [upgrade 4.3.1](https://helm.sh/docs/helm/helm_upgrade/) · [upgrade 3.x](https://helm.sh/docs/v3/helm/helm_upgrade/) · [rollback](https://helm.sh/docs/helm/helm_rollback/)
- Docker · Trivy: [buildx build](https://docs.docker.com/reference/cli/docker/buildx/build/) · [Docker security](https://docs.docker.com/engine/security/) · [Trivy image CLI](https://trivy.dev/latest/docs/references/configuration/cli/trivy_image/)
- The Credentials Binding page shows how to use `withCredentials` only for `usernamePassword` and warns to use single quotes · the `file` and `sshUserPrivateKey` types are cited from the Using a Jenkinsfile page

# Sources · windows-code-signing

### Checked 2026-12-09

- Microsoft Learn: [Create a certificate for package signing](https://learn.microsoft.com/windows/msix/package/create-certificate-package-signing) · [MSIX troubleshooting guide](https://learn.microsoft.com/en-us/windows/msix/msix-troubleshooting-guide) · [New-SelfSignedCertificate](https://learn.microsoft.com/powershell/module/pki/new-selfsignedcertificate) · [Set-AuthenticodeSignature](https://learn.microsoft.com/powershell/module/microsoft.powershell.security/set-authenticodesignature) · [about_Signing](https://learn.microsoft.com/en-us/powershell/module/Microsoft.PowerShell.Core/About/about_Signing)
- Microsoft Q&A: [Trusted Signing for other countries](https://learn.microsoft.com/en-us/answers/questions/2243504/trusted-signing-for-other-countries) · [When will Azure Artifact Signing support Australia](https://learn.microsoft.com/en-us/answers/questions/5834570/when-will-azure-artifact-signing-support-australia)
- CA/Browser Forum: [Code Signing requirements](https://cabforum.org/working-groups/code-signing/requirements/) (latest listed 3.11.0, 2026-06-16) · hardware key rule from ballot CSC-17, in force 2023-06-01, read in vendor summaries: [DigiCert](https://digicert.com/blog/improved-requirements-for-code-signing-key-protection) · [Thales](https://cpl.thalesgroup.com/blog/encryption/ca-b-forum-code-signing-requirements-private-keys). The clause wording in the baseline PDF itself was not opened.
- SmartScreen rows in section 1 are อนุมาน: no Microsoft page states the exact behaviour for a self-signed file with the certificate installed.
### Windows packaging · checked 2026-12-09

- Microsoft Learn: [Code signing options](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options) (page updated 2026-11-10) · [Artifact Signing quickstart](https://learn.microsoft.com/en-us/azure/artifact-signing/quickstart) (2026-05-21) · [Artifact Signing FAQ](https://learn.microsoft.com/en-us/azure/artifact-signing/faq) (2026-11-20) · [SmartScreen reputation](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation) (2026-05-06) · [MSIX overview](https://learn.microsoft.com/en-us/windows/msix/overview) (2026-10-12) · [Signing overview](https://learn.microsoft.com/en-us/windows/msix/package/signing-package-overview) (2026-04-15) · [Packaged or unpackaged](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/packaging/) (2026-08-29)
- Updates: [App Installer file](https://learn.microsoft.com/en-us/windows/msix/app-installer/app-installer-file-overview) (2026-04-20) · [Update settings](https://learn.microsoft.com/en-us/windows/msix/app-installer/update-settings) (body 2021-12-30, metadata 2025-06-10) · [Velopack docs](https://docs.velopack.io/) · [Velopack signing](https://docs.velopack.io/packaging/signing)
- Tray and startup: [NotifyIcon](https://learn.microsoft.com/en-us/dotnet/api/system.windows.forms.notifyicon) · [Notification area guidance](https://learn.microsoft.com/en-us/windows/win32/uxguide/winenv-notification) (written for Windows 7, 2021-08-26) · [desktop:StartupTask](https://learn.microsoft.com/en-us/uwp/schemas/appxpackage/uapmanifestschema/element-desktop-startuptask) (2026-06-17)
- winget: [Submit packages](https://learn.microsoft.com/en-us/windows/package-manager/package/) (2024-11-22) · [Manifest](https://learn.microsoft.com/en-us/windows/package-manager/package/manifest) (2026-09-14) · [Repository policies](https://learn.microsoft.com/en-us/windows/package-manager/package/windows-package-manager-policies) (2026-08-30) · [Submit to the repository](https://learn.microsoft.com/en-us/windows/package-manager/package/repository) (2026-03-24; no signature required, antivirus scans, `winget validate`)
- Signing errors and Store account: [MSIX signing known issues](https://learn.microsoft.com/en-us/windows/msix/package/signing-known-issues) (2026-04-15; publisher must match certificate subject) · [Open a developer account](https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account) (2026-10-29; no registration fee in the new flow)
- Capabilities: [App capability declarations](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/app-capability-declarations) (2026-12-03; full-trust packaged desktop apps declare `runFullTrust`)
- Two Microsoft pages list different Artifact Signing countries (code-signing-options: USA, Canada, EU, UK; quickstart: also Australia, New Zealand, Japan, South Korea, Singapore, Switzerland, Norway, Israel); Thailand is on neither. Velopack's signing page still says EV gives instant SmartScreen reputation, which Microsoft's pages say ended in 2024. Prices are not stored; open the code-signing-options page.

# Sources · signed releases and feature flags

### Checked 2026-12-10

- Signed releases: see the source list at the top of `signed-releases-and-sbom.md` (SLSA v1.1 levels and v1.2 build requirements, Sigstore cosign sign and verify pages, GitHub artifact attestation pages). Not opened: the cosign container-signing page, the GitHub Actions OIDC issuer page.
- Feature flags: [OpenFeature intro](https://openfeature.dev/docs/reference/intro). The JavaScript SDK page returned empty; no SDK code is copied.
