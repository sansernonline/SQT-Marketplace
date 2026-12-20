# Licence check — can we ship this dependency inside a closed commercial product?

Use when: adding a dependency · before handover to a customer · the customer or contract asks for a list of open-source licences · building an SBOM (software bill of materials) · someone says "it is on GitHub so it is free to use"

This is an engineering check, not legal advice. When a licence is unclear or the policy below says "ask", the user decides and may involve a lawyer (`รออนุมัติ`).

## 1 · Find the licence of every dependency

1. List direct and transitive dependencies from the lockfile (same lockfile rule as [`dependency-updates.md`](dependency-updates.md)).
2. Read the licence as an SPDX identifier (short standard name such as `MIT`, `Apache-2.0`, `AGPL-3.0-only`). The SPDX License List gives each licence one short identifier, so scanners and humans use the same word.
3. Tools that read lockfiles and print licences:

| Stack | Command (check the flags on your version) |
|---|---|
| Node | `npx license-checker --production --summary` |
| Python | `pip-licenses --format=markdown` |
| .NET | `dotnet-project-licenses -i .` |
| Every stack | `trivy fs --scanners license .` or `syft . -o spdx-json` |

4. Anything with no licence, `UNKNOWN`, `NOASSERTION` or a custom text → treat as "ask" (section 3). No licence means all rights reserved, so we may not use it.

## 2 · Copyleft versus permissive — what changes for a closed product

| Group | Examples (SPDX id) | What it asks of us | Default policy for closed commercial code |
|---|---|---|---|
| Permissive | `MIT` · `BSD-2-Clause` · `BSD-3-Clause` · `Apache-2.0` · `ISC` | Keep the copyright and licence text; `Apache-2.0` also asks to keep NOTICE text and gives a patent grant | Allowed |
| Weak copyleft | `LGPL-3.0-only` · `MPL-2.0` · `EPL-2.0` | Changes to that library or file must stay open; our own code may stay closed if we only use it as intended (for LGPL, dynamic linking and letting the user relink) | Allowed if used unmodified or as a separate component; ask if we change it or link statically |
| Strong copyleft | `GPL-2.0-only` · `GPL-3.0-only` | Distributing a work that includes it can require the whole work under the GPL | Do not ship inside a closed product; fine as a separate tool we only run |
| Network copyleft | `AGPL-3.0-only` · `SSPL-1.0` | AGPL section 13: if you modify the program, users who interact with it over a network must be offered the source of your version | Forbidden in anything we host or deliver; ask the user first |
| Non-commercial or custom | `CC-BY-NC-*` · "free for personal use" · source-available licences | Usually bans commercial use | Forbidden until a lawyer reads it |

Notes that change the answer:
- A dependency used only at development time (test runner, linter, build tool) that is not shipped rarely creates a duty; record it but do not block.
- "We only run it on our server" does not remove the duty for AGPL when users reach it over the network.
- Check the licence per version; some projects change licence between releases.
- A dual-licensed package (`MIT OR GPL-2.0-only`) lets us pick the permissive side; write which one we chose.

## 3 · Decision per dependency

| Result | Action |
|---|---|
| Allowed | Add to the licence list and the notices file |
| Ask | Stop adding it; put the question in `รออนุมัติ` with the package, version, licence, and how it is used (linked, modified, separate process) |
| Forbidden | Find a replacement, or write the feature ourselves; record the choice in `decision-desk/decision-log` |

## 4 · Records to keep

- **Licence field in the SBOM.** In SPDX each package has a declared licence (what the authors state; do not fill it from a third-party repository) and a concluded licence (what we conclude governs it). Use a valid SPDX expression, `NONE` when there is no licence, or `NOASSERTION` when we cannot say, and explain `NOASSERTION` in the comments field. CycloneDX carries the same information in its `licenses` field. Generate with `syft` or `trivy` and commit the file at each release.
- **Notices file** `THIRD-PARTY-NOTICES.md` (or the format the licence asks for): package · version · licence id · copyright line · link to the licence text. Ship it with the product when any licence in the list asks to keep notices (MIT, BSD, Apache-2.0 all do).
- **Policy file** `docs/LICENSE-POLICY.md`: the table in section 2 as the project accepts it, plus the date the user agreed.
- Re-run the scan whenever the lockfile changes; make it a CI step that fails on "Forbidden" ids.

## 5 · Handover

The handover pack (`qa-docs/references/uat-and-handover.md`) includes the licence list and the notices file. If the customer's contract has its own licence rules, those win over this default table.

## Sources

- [SPDX License List](https://spdx.org/licenses/) (identifiers; list version 3.29.0 dated 2026-09-16 on the page) · viewed 2026-11-29
- [SPDX Specification 2.3.1, package information (concluded licence 7.13, declared licence 7.15)](https://spdx.github.io/spdx-spec/v2.3.1/package-information/) · viewed 2026-11-29
- [OSI — AGPL-3.0 text, section 13 Remote Network Interaction](https://opensource.org/license/agpl-v3) · viewed 2026-11-29
- [OSI — LGPL-3.0 text, Combined Works](https://opensource.org/license/lgpl-3-0) · [MPL-2.0 text, Larger Work](https://opensource.org/license/mpl-2-0) · [MIT text](https://opensource.org/license/mit) · viewed 2026-11-29
- [OSI — Open Source Definition](https://opensource.org/osd) (open source still has licence terms; "free of charge" is not a licence) · viewed 2026-11-29
- The GNU licence pages (gnu.org) returned 403, so GPL strong-copyleft wording is taken from common practice, not an opened page (รอยืนยัน · agent: open gnu.org GPL-3.0 section 5 and the GPL FAQ). Tool command flags (รอยืนยัน · agent: check `--help` of each tool)
