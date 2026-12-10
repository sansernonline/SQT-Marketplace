# playbook · windows-release — ship a Windows desktop app version

Use when: "ปล่อยแอป Windows" · a new installer or MSIX goes to users · first signed release · users report a SmartScreen warning · auto-update must be set up.
Main principles: [`dev-principles`](../principles/dev-principles/SKILL.md) · [`references/operations.md`](../principles/dev-principles/references/operations.md) · [`references/security.md`](../principles/dev-principles/references/security.md)
Main skills: `cicd-and-release` [`windows-packaging`](../skills/cicd-and-release/references/windows-packaging.md) · [`stack-dotnet`](../skills/stack-dotnet/SKILL.md) · [`security-gate`](../skills/security-gate/SKILL.md) · [`software-law`](../skills/software-law/SKILL.md) when the app is sold or delivered to a client

> Buying a signing certificate, signing in to a certificate account and publishing are owner-only actions. Prepare them under "รออนุมัติ" (awaiting approval) and carry on with the other parts.

## ขั้นตอน · Steps (copy into the todo as written)

1. Pick the path with `windows-packaging` section 2 (MSIX, installer, portable) and write the choice and reason in one line; a tray app also reads section 7 · ใคร: หัวหน้าทีม
2. Set the version once in the project file and let the build stamp it into the binary, the installer and the update feed · ใคร: `developer` ตัวใหม่
3. Plan signing with section 4 (who can use which certificate) and SmartScreen expectations with section 5; tell the user plainly what a new or unsigned file will show · ใคร: หัวหน้าทีม
4. Build in the pipeline per section 9: build → test → sign → package → checksum, with secrets kept in the CI secret store · ใคร: `devops-engineer` ตัวใหม่
5. Set up updates per section 6 (and winget per section 8 if wanted); test the upgrade path from the last released version, not only a fresh install · ใคร: `devops-engineer` ตัวใหม่
6. Test on a clean Windows VM: install, first run, upgrade from the previous version, uninstall leaves no orphan files or registry keys, the signature shows the right publisher · ใคร: `qa-tester` ตัวใหม่
7. ตรวจ with section 10 "Check before sending", plus `security-gate` on the code and bundled libraries · ใคร: `reviewer` ตัวใหม่

## Done when

A signed (or knowingly unsigned, with the warning explained) package, checksum and update feed are ready, install and upgrade passed on a clean VM, and the user publishes it.
