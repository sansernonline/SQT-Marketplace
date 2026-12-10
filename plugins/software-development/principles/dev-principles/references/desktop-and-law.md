# Principle · desktop apps users can trust to install and update, and client work with the terms written first
> A desktop app is judged at install and update, not only at run time. Client work is judged by its contract before its code.

## What good work looks like
1. **Pick the packaging path on purpose.** MSIX, an installer or a portable build each change signing, updates and what SmartScreen shows; write the choice and why. Check by eye: the project README or ADR names the path and its reason (W1 section 2).
2. **Sign, or explain the warning.** A signed build with a known publisher avoids most warnings; an unsigned build ships only when the user knows what a new user will see. Check by eye: the release notes say signed or unsigned, and who holds the certificate (W1 sections 4–5).
3. **Test the upgrade, not only the fresh install.** Users already have the last version; an update that loses settings or leaves two copies is a failed release. Check by eye: the test log has install, upgrade from the previous version and uninstall on a clean machine (W1 sections 6 and 10).
4. **Keep UI work off the UI thread.** Long work runs in the background and reports back; the window never freezes. Check by eye: no file, network or database call runs on the UI thread in the changed code (`stack-dotnet`).
5. **Write the client terms before the work.** Scope, acceptance, payment milestones, who owns the code, support period and liability are in the contract or quote. Check by eye: the project folder holds signed terms covering those six items before build starts (L1).
6. **Know the licence of every library you ship.** Copyleft, attribution and notice duties travel with the product. Check by eye: a licence list of bundled libraries exists and fits how the product is distributed (L2).
7. **Personal data needs a processing agreement when you handle it for a client.** Check by eye: if the system stores the client's customers' data, a data processing agreement is in place (L3).
8. **Law is general information.** Point to the source and say when a lawyer should read the contract. Check by eye: contract advice carries that line (L1).

## Common mistakes
- Shipping an unsigned installer and leaving users to fight SmartScreen alone.
- Starting a client build on a chat message instead of written terms.
- Discovering a copyleft library in the product after delivery.

## Use together with
skills: `cicd-and-release` ([`windows-packaging`](../../../skills/cicd-and-release/references/windows-packaging.md)) · `stack-dotnet` · [`software-law`](../../../skills/software-law/SKILL.md) · `product-planning` (client pipeline) · playbooks `windows-release` · `new-project` · `ship`

## Sources (checked 2026-12-10)
These principles restate the plugin's own skills; the outside sources sit in the files named.
- W1 · `cicd-and-release/references/windows-packaging.md` sections 2, 4–6, 10
- L1 · `software-law/references/dev-contract-sla.md` · `code-ownership.md`
- L2 · `software-law/references/open-source-in-products.md`
- L3 · `software-law/references/pdpa-and-dpa.md`
