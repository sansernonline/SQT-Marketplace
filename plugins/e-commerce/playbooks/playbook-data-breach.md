# playbook · data-breach — customer data leaked, the 72 hours

Use when: customer names, phones, addresses, slips or ID card photos leaked · an order sheet link was posted · a former admin still has access · a vendor says it was hacked · customers report scam calls quoting their orders.
Main principles: [`shop-principles`](../principles/shop-principles/SKILL.md) · [`thai-paperwork.md`](../principles/shop-principles/references/thai-paperwork.md) · [`customer-care.md`](../principles/shop-principles/references/customer-care.md)
Main skills: `pdpa-workflow` ([`breach-runbook`](../skills/pdpa-workflow/references/breach-runbook.md) · [`pdpa-templates`](../skills/pdpa-workflow/references/pdpa-templates.md) section 4) · `customer-care` · agent `compliance-helper`
Setting up PDPA before anything leaks → [`pdpa-setup`](playbook-pdpa-setup.md)

## ขั้นตอน (Steps — copy into the todo exactly)

1. Write the time the shop became aware in the breach log, then contain per the runbook rows 0–4: change passwords, remove shared links, log out every LINE OA and Seller Center admin, revoke app and API access, call the vendor · ใคร: หัวหน้าทีม (password and admin changes: ผู้ใช้)
2. Scope per rows 4–24: which data, how many customers, any sensitive data (ID card, health, religion), likely harm · ใคร: `compliance-helper` ตัวใหม่
3. Decide per rows 24–48 whether to notify สคส. and whether to tell customers, and write the reason in the log even when the answer is no; sensitive or large leaks → advise a lawyer · ใคร: `compliance-helper` ตัวใหม่
4. Draft the PDPC form and the customer message (what happened, what the shop did, what to do: ignore calls claiming to be the shop, never pay a "refund fee") per `customer-care` tone; both go to "รออนุมัติ" (awaiting approval) · ใคร: `compliance-helper` ตัวใหม่
5. Fix the cause now, without waiting for the notices to go out (the setting, access right or vendor that let the data leak), and prove it is closed: open the old link signed out, and the owner tries the old login · ใคร: หัวหน้าทีม (password and admin changes, old login test: ผู้ใช้)
6. ตรวจ before the owner sends — awareness time logged, containment done before scoping, the cause proven closed or named in the notice as still open (never hold the notice for the fix), the notify decision has a written reason, drafts match the runbook's clock (72 hours, late notice up to 15 days with a reason), no customer data pasted into chat or files beyond what the form needs · ใคร: `reviewer` ตัวใหม่
7. Report: the date and time the 72 hours end, what the owner must send and where, what is still unknown; then update ROPA and vendor terms per the runbook's vendor section and add the leak to the shop's monthly review · ใคร: หัวหน้าทีม

## Done when

Access is closed, the breach log has the time, scope and a reasoned notify decision, the PDPC form and customer message are drafted for the owner to send inside 72 hours, and the cause has a fix or is named in the notice as still open.
