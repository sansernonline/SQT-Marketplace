# Principle · systems in work that involves law or money
> Software that touches money, health, physical devices or legal documents must be able to prove afterwards what happened, and when it fails it must do the least harm.

Cross-domain principles, not per-domain ones: they apply to payments, health, insurance, Internet of Things (IoT) devices, smart contracts, multi-tenant (SaaS) systems, online checkout and legal documents. This file is not case-specific legal or medical advice.

## What good work looks like
1. **Every command that moves money gives the same result when re-run, using an idempotency key created by the caller** — Dropped networks and retries are normal, and without duplicate protection the money is taken twice · Check by eye: repeating the same payment request gives the same result and the money moves once, and the system rejects the same key sent with different data · **Thailand only:** a payment system or service provider covered by the พ.ร.บ.ระบบการชำระเงิน พ.ศ. 2560 (Payment Systems Act B.E. 2560) must get a license or register with ธนาคารแห่งประเทศไทย (ธปท., Bank of Thailand) before doing business (S1, S2, S3, S4)
2. **Record events append-only, show who did what and when, and correct mistakes with a new entry, never by overwriting** — A record that can be edited afterwards cannot serve as evidence · Check by eye: no command edits or deletes history rows, the log is tamper-resistant, and the log has no passwords or card numbers · **Thailand only:** law and regulators may require traffic/access data to be kept for a set period; check the latest period in `web-service-essentials` and `pdpa-compliance` or an official source (S5, S6, S7, S8, S9)
3. **Collect only the data the purpose needs, and sensitive data such as health needs a clear legal basis** — Data you do not keep cannot leak · Check by eye: every data field has a reason, card verification data is not kept after approval even if encrypted, and storage moves to provider tokens · **Thailand only:** พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล (Personal Data Protection Act, PDPA) section 22 says collect only what is necessary, and section 26 says health data needs explicit consent unless an exception applies (S10, S11, S12, S13)
4. **Things that are hard to fix once released (device firmware, smart contracts) pass a heavier gate before release and have a safe update path, a rollback, or an emergency stop** — Fixing after release is impossible or costly, and an update with no signature check is an attack path · Check by eye: updates carry a signature checked before install, rollback to an old vulnerable version is blocked, a power cut mid-update does not brick the device, and a contract has limited admin rights, tests and a stop path (S14, S15, S16)
5. **Separate tenant data at the data layer and in the architecture, not just by hiding buttons on screen** — A correctly logged-in user can still reach another tenant's data if scope is not enforced · Check by eye: every query is bound to the tenant ID from the server-side session, not a value the client sends, and a test proves tenant A cannot open tenant B's data (S17, S18, S19, S20)
6. **The checkout page shows the real total before the user pays, and the order button states plainly that it commits the buyer to pay** — Costs that appear at the very end are the top reason people abandon carts and a pattern regulators act against · Check by eye: the total including shipping and tax is visible before personal details are entered, the final button uses wording that says payment (European Union law requires this), and signing up is not forced in order to buy (S21, S22, S23)
7. **An electronically signed document identifies the signer and the intent to approve, and proves the content was not changed after signing** — The law accepts electronic data when the method is reliable · Check by eye: a file opened later can have its signature verified, shows who and when, and fails verification if the content is changed · **Thailand only:** the พ.ร.บ.ว่าด้วยธุรกรรมทางอิเล็กทรอนิกส์ พ.ศ. 2544 (Electronic Transactions Act B.E. 2544) section 9 says a signature must identify the signer and show acceptance of the message, and section 10 says the original must keep its integrity by a reliable method (S24, S25, S26)
8. **Exchange health data and controlled documents with machine-readable international standards, not a format only our system uses** — Systems that cannot talk to each other force re-keying and errors · Check by eye: exported data uses a standard format such as Fast Healthcare Interoperability Resources (FHIR) with the version stated · **Thailand only:** สำนักงานพัฒนาธุรกรรมทางอิเล็กทรอนิกส์ (สพธอ., Electronic Transactions Development Agency, ETDA) published the standard recommendation ขมธอ. 34-2566 for electronic medical certificates on FHIR (S27, S28, S26)

## Common mistakes
- Payment requests with no idempotency key, then retry on timeout → the customer is charged twice (S1, S2)
- Edit the amount in the existing table instead of recording a correcting entry → no audit afterwards (S5, S8)
- Keep the card verification code "temporarily" → breaks the requirement even when encrypted (S12)
- Ship firmware unsigned or with no rollback path → devices are hijacked or the whole fleet is bricked (S14, S15)
- Hide fees until the last page → customers abandon the cart and it counts as a deceptive pattern (S21, S22)
- Use a tenant ID sent by the client as the permission filter → data leaks across tenants (S17, S20)

## Use with
skills: `domain-systems` · `web-service-essentials` · `pdpa-compliance` · playbook: `feature` · `review` · `ship`

## Sources (checked 2026-11-27)
- S1 · Idempotent requests, Stripe API · https://docs.stripe.com/api/idempotent_requests · principle 1 (idempotency key, safe to retry, check parameters match)
- S2 · Making retries safe with idempotent APIs, Amazon Builders' Library · https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ · principle 1
- S3 · The Idempotency-Key HTTP Header Field, IETF Internet-Draft · https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/ · principle 1
- S4 · การกำกับตาม พ.ร.บ. ระบบการชำระเงิน พ.ศ. 2560 (Oversight under the Payment Systems Act B.E. 2560), ธปท. · https://www.bot.or.th/th/our-roles/payment-systems/payment-act-oversight.html · principle 1 (Thailand)
- S5 · สรุปประกาศการเก็บข้อมูลจราจรคอมพิวเตอร์ (Summary of the computer traffic data retention notice), iLaw · https://www.ilaw.or.th/articles/4832 · principle 2 (Thailand, duty to keep traffic data)
- S6 · Books: an immutable double-entry accounting database service, Square Engineering · https://developer.squareup.com/blog/books-an-immutable-double-entry-accounting-database-service/ · principle 2 (correct with a new entry)
- S7 · Logging Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html · principle 2 (when, where, who, what; tamper-proof; do not log secrets)
- S8 · 45 CFR 164.312 Technical safeguards (b) Audit controls, US Code of Federal Regulations · https://www.law.cornell.edu/cfr/text/45/164.312 · principle 2
- S9 · Guide to Computer Security Log Management (SP 800-92), NIST · https://csrc.nist.gov/pubs/sp/800/92/final · principle 2
- S10 · Personal Data Protection Act B.E. 2562 (unofficial English translation) · https://pdpa.msu.ac.th/wp-content/uploads/2022/05/EN-PDPA-2019.pdf · principle 3 (ม.22, 26, 37)
- S11 · Article 5 Principles relating to processing of personal data, GDPR · https://gdpr-info.eu/art-5-gdpr/ · principle 3 (data minimisation, purpose limitation)
- S12 · Why is storage of sensitive authentication data after authorization not permitted, PCI Security Standards Council FAQ · https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/for-pci-dss-why-is-storage-of-sensitive-authentication-data-sad-after-authorization-not-permitted-even-when-there-are-no-primary-account-numbers-pans-in-an-environment/ · principle 3
- S13 · PDPA Presentation, สำนักงานคณะกรรมการ ก.ล.ต. (Securities and Exchange Commission, Thailand) · https://www.sec.or.th/TH/Documents/Seminars/20200305-Presentation-PDPA.pdf · principle 3 (collect only what is necessary, sensitive data)
- S14 · ETSI EN 303 645 Cyber Security for Consumer IoT, ETSI · https://www.etsi.org/deliver/etsi_en/303600_303699/303645/02.01.01_60/en_303645v020101p.pdf · principle 4 (5.3 secure updates, verify integrity)
- S15 · RFC 9019 A Firmware Update Architecture for IoT, IETF · https://www.rfc-editor.org/rfc/rfc9019 · principle 4 (sign the manifest, block rollback, fail-safe)
- S16 · Smart contract security, ethereum.org · https://ethereum.org/en/developers/docs/smart-contracts/security/ · principle 4 (cannot be changed, test and audit first, emergency stop)
- S17 · Multi-Tenant Security Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html · principle 5
- S18 · Tenant isolation, AWS SaaS Architecture Fundamentals · https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html · principle 5
- S19 · Tenancy models for a multitenant solution, Microsoft Azure Architecture Center · https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models · principle 5
- S20 · A01:2021 Broken Access Control, OWASP Top 10 · https://top10.owasp.org/2021/A01_2021-Broken_Access_Control/ · principle 5
- S21 · Cart Abandonment Rate Statistics, Baymard Institute · https://baymard.com/blog/cart-abandonment-rate-statistics · principle 6 (extra costs too high 40%, forced account creation 18%, total not visible 12%)
- S22 · Bringing Dark Patterns to Light, FTC · https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf · principle 6
- S23 · Directive 2011/83/EU Article 8, Consumer Rights · https://www.legislation.gov.uk/eudr/2011/83/article/8 · principle 6 (the button must say it commits the buyer to pay)
- S24 · Electronic Transactions Act B.E. 2544 (English translation), ETDA · https://etda.or.th/getattachment/8faa736b-3235-49c8-8b01-d37ff53a9a45/ENG-Version.aspx · principle 7 (ม.9, 10, 12)
- S25 · สรุป พ.ร.บ.ธุรกรรมทางอิเล็กทรอนิกส์ (Summary of the Electronic Transactions Act) (ม.7, 9, 10, 26), สพธอ. · https://etda.or.th/getattachment/95a6dcdc-1517-4e1c-b436-19301bf01f9a/เอกสารบทความสงพมพออก-(Print-Out).aspx · principle 7
- S26 · ขมธอ. 34-2566 ใบรับรองแพทย์อิเล็กทรอนิกส์ (Electronic Medical Certificate), สพธอ. · https://etda.or.th/getattachment/3daecda8-9a69-4968-be10-facb507f5510/ขมธอ-34-2566.aspx · principle 7, 8 (structure on FHIR, signing and verifying the document)
- S27 · FHIR Overview, HL7 · https://hl7.org/fhir/ · principle 8
- S28 · Fast Healthcare Interoperability Resources, HealthIT.gov (ONC) · https://healthit.gov/interoperability/investments/fhir/ · principle 8
