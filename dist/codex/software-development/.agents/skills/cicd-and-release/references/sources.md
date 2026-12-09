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
