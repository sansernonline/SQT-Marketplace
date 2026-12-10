# Open-source code inside a product we sell

Use when: a product we sell or hand over (an app, a WordPress plugin, a SaaS, a desktop app) contains open-source code · choosing the licence our own product ships under · a customer asks what they may do with what we deliver.

The dependency scan, the SPDX names and the copyleft policy table live in `security-gate` [`license-check.md`](../../security-gate/references/license-check.md). Run that first. This file covers the decisions that come after the scan.

## 1 · Questions the scan does not answer

| Question | What decides it | Status |
|---|---|---|
| Do we "distribute" or only run it on our server? | A copyleft licence asks for source when we distribute; AGPL also when users use it over a network. SaaS that never ships the binary still falls under AGPL. Read the licence text on opensource.org or the SPDX page for the exact trigger. | ใช้แล้ว · licence text · [SPDX License List](https://spdx.org/licenses/) · ตรวจ 2026-12-09 |
| Does a GPL host force our add-on to be GPL? | Depends on how tightly the add-on links to the host. For WordPress plugins the WordPress project's view is that plugins and themes are derivative works and inherit the GPL, while it admits a legal grey area on what counts as a derivative work. Treat a closed WordPress plugin as a legal risk. | WordPress project view, not a court ruling · [WordPress license page](https://wordpress.org/about/license/) · ตรวจ 2026-12-09 |
| Can we change a dependency's licence notice? | No. Keep every copyright and licence notice in the delivered package, and list them in a `THIRD-PARTY-NOTICES` file. | ใช้แล้ว · each licence's notice clause · [SPDX License List](https://spdx.org/licenses/) · ตรวจ 2026-12-09 |
| Does open-source code we included belong to the client after a hand-over? | No. The client gets our part under the contract; third-party code stays under its own licence. Say so in the contract's IP clause ([`code-ownership.md`](code-ownership.md) · [`dev-contract-sla.md`](dev-contract-sla.md) section 1). | ใช้แล้ว · follows from the licence · ตรวจ 2026-12-09 |

## 2 · Picking the licence of our own product

| Goal | Common choice | Note |
|---|---|---|
| Closed commercial product | Proprietary EULA (end-user licence agreement) or a subscription agreement | All dependencies must pass the closed-product policy in `license-check` |
| Open core, paid extras | Permissive or copyleft core + proprietary add-ons | Keep the paid add-on in its own package so the core licence does not reach it |
| Code we publish to win clients | MIT or Apache-2.0 | Apache-2.0 adds an explicit patent licence |

Licence choice is a business decision for the owner (`รออนุมัติ`); write the options and the trade-off, do not pick for them.

## 3 · What goes into the hand-over package
- `THIRD-PARTY-NOTICES` (or the SBOM from `license-check`) with every licence text that asks to be shipped.
- Source offer, if any copyleft component is distributed.
- A line in the delivery note: "third-party components remain under their own licences".
