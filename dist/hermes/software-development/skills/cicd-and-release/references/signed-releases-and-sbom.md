# Signed releases, SLSA provenance and SBOM in CI

Use when: a release must be provable (customer, tender, EU Cyber Resilience Act (CRA) duty, "was this built by your CI?") · you add signing, provenance or a software bill of materials (SBOM) to a pipeline. Windows `.exe` or `.msix` signing is a different thing: `windows-code-signing.md`.

Sources, checked 2026-12-10: [SLSA levels](https://slsa.dev/spec/v1.1/levels) · [SLSA build requirements](https://slsa.dev/spec/v1.2/build-requirements) · [cosign sign blob](https://docs.sigstore.dev/cosign/signing/signing_with_blobs/) · [cosign verify](https://docs.sigstore.dev/cosign/verifying/verify/) · [GitHub artifact attestations](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations) · [concepts](https://docs.github.com/en/actions/concepts/security/artifact-attestations). Commands below were read from these pages, not run here.

## 1 · What each piece proves

| Piece | Proves | Does not prove |
|---|---|---|
| Signature (cosign) | This file was signed by this identity | The code is safe |
| Provenance (SLSA) | Which repo, commit and workflow built it | The repo itself was clean |
| SBOM | Which components are inside | Those components have no flaw (scan it) |

All three attach to the one artifact from "build once": sign and attest the artifact you promote, by digest, never a rebuild.

## 2 · SLSA Build track: pick a level

The spec current on the site is v1.2; the level text below is stable across v1.1 and v1.2.

| Level | Requirement | In practice |
|---|---|---|
| Build L1 | Provenance exists | CI writes a provenance file |
| Build L2 | Signed provenance from a hosted build platform | Hosted CI plus a signing step the build cannot forge by accident |
| Build L3 | Hardened platform: signing secrets unreachable by build steps, fresh isolated build each time | Hosted CI with a reusable workflow that does the build and the attestation |

- GitHub says artifact attestations alone give **Build L2**; L3 needs the build in a shared reusable workflow that isolates the build from the calling workflow. A self-hosted runner that is reused between jobs does not meet "fresh environment" without extra work `(รอยืนยัน · ภายนอก: GitHub's exact wording on self-hosted runners)`.
- Claim the level you can show. Say "Build L2" in the release notes only after a verify command passes (section 4).
- Jenkins, Azure DevOps and GitLab: the SLSA page above does not list them. Check the platform's own provenance feature `(รอยืนยัน · ภายนอก: provenance support per platform)`, or sign with cosign and call it signed, not "SLSA L2".

## 3 · Sign with cosign (Sigstore)

Keyless signing uses the CI job's identity token, so no private key sits in the pipeline.

```
# file (zip, installer, binary): the bundle holds signature, certificate, log proof
cosign sign-blob app-1.4.0.zip --bundle app-1.4.0.zip.sigstore.json

# a key you hold in a KMS or file, non-interactive
cosign sign-blob --yes --key cosign.key --bundle app-1.4.0.zip.sigstore.json app-1.4.0.zip
```

- Ship the `.sigstore.json` next to the file. Without it nobody can verify.
- Container image: `cosign sign IMAGE@sha256:<digest>` (sign the digest, not a tag; the form is from cosign's container-signing page, which was not opened) `(รอยืนยัน · ภายนอก: cosign sign page, current flags)`.
- In CI the job needs permission to get an identity token (GitHub: `id-token: write`).
- Keyless signatures go to a public transparency log. For a private or air-gapped project use `--key` with a KMS key and say so.

## 4 · Verify: the step people skip

```
cosign verify-blob app-1.4.0.zip --bundle app-1.4.0.zip.sigstore.json \
  --certificate-identity=<who signed> --certificate-oidc-issuer=<issuer URL>

cosign verify <image URI> --certificate-identity=<who signed> --certificate-oidc-issuer=<issuer URL>
```

The identity and the issuer must be filled in and exact. For a GitHub workflow the issuer is the GitHub Actions token issuer and the identity is the workflow path; the page shows only the GitHub OAuth issuer `https://github.com/login/oauth`, so take both values from your own signing run `(รอยืนยัน · ภายนอก: Actions OIDC issuer string)`.

## 5 · GitHub Actions shape

```yaml
permissions:
  contents: read
  id-token: write        # identity token for signing
  attestations: write    # store the attestation
  # packages: write      # add when pushing a container image
steps:
  - uses: actions/attest@v4          # pin to a commit SHA in real use
    with:
      subject-path: dist/app-1.4.0.zip       # a binary or file
      # image: subject-name (no tag) + subject-digest sha256:... + push-to-registry: true
```

Verify: `gh attestation verify dist/app-1.4.0.zip -R <org>/<repo>` (image: `oci://ghcr.io/<org>/<image>:<tag>`).

- Pin third-party actions to a commit SHA, and grant the permissions only to the job that attests.
- Do not attest on a pull request from a fork (no secrets rule, `SKILL.md` section 6).

## 6 · SBOM in CI

1. Generate at build time from the built artifact or lockfile, one file per release: `syft` or `trivy` (SPDX or CycloneDX), or the per-language CycloneDX tools in `security-gate/references/owasp-stack-checks.md`. Licence fields: `security-gate/references/license-check.md`.
2. Attest it with the same action: `actions/attest@v4` with `sbom-path`; verify SPDX with `--predicate-type https://spdx.dev/Document/v2.3`. Or sign it as a file with cosign.
3. Scan the SBOM for known flaws in the pipeline and fail on the severity the team agreed beforehand.
4. Keep it with the release (release assets or the artifact store, same 30-day-or-longer retention as the artifact).

## 7 · Checklist before saying "signed release"

- [ ] Signed and attested artifact is the same digest that went to production
- [ ] Verify command ran in a clean shell and passed, output saved with the release
- [ ] No private key or token in git, logs or build steps that run untrusted code
- [ ] SBOM generated per release, scanned, stored
- [ ] The level claimed (L1 / L2 / L3) matches section 2 and what the verify step shows
- [ ] EU CRA duties (if you sell into the EU): `software-law/references/eu-cra.md`
