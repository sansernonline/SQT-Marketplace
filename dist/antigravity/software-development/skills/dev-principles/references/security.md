# Principle · Secure software
> The system must protect users' data and rights from foreseeable attacks. The owner's minimum bar is all 10 items of the Open Worldwide Application Security Project (OWASP) Top 10:2025.

Minimum-bar map: A01 Broken Access Control → principle 2 · A02 Security Misconfiguration → 7 · A03 Software Supply Chain Failures → 6 · A04 Cryptographic Failures → 5 · A05 Injection → 3 · A06 Insecure Design → 1 · A07 Authentication Failures → 4 · A08 Software or Data Integrity Failures → 6 · A09 Security Logging and Alerting Failures → 8 · A10 Mishandling of Exceptional Conditions → 8

## What good work looks like
1. **Think about security from design, and model threats at the key points.** Flaws from bad design cannot be fixed by better code. Check by eye: entry points, permissions and money steps have a note on what could go wrong and what will be done; security requirements sit in user stories; tests cover both normal use and misuse (S1, S2, S3, S4)
2. **Check permission on the server for every request, deny by default, and check that the caller owns the data.** Checks on the screen can be bypassed, and guessing object IDs is the top API vulnerability. Check by eye: every endpoint that reads or changes data calls the same permission checker, no permission means fail, and a test shows user A cannot open user B's data (S5, S6, S7)
3. **Outside data must never become a command.** Interpreters run mixed-in input as commands, so separate data from commands at the source. Check by eye: database commands use parameters, never string concatenation; input validation is allow-list based; escaping is the last resort (S8, S9, S10)
4. **Authenticate with a proven system, turn on multi-factor authentication, and give attackers no hints.** Home-built systems fail easily, and passwords alone get stolen and reused. Check by eye: multi-factor authentication (MFA) is on, passwords are checked against known-leaked lists, the failed-login message is the same in every case, failed attempts are limited, and passwords are stored with a slow hash function. NIST criteria: single-factor passwords at least 15 characters, support up to 64, no forced character composition, no forced periodic change (S11, S12, S13)
5. **Keep sensitive data to a minimum and encrypt with standard libraries, never a self-made algorithm.** Data you did not keep cannot leak, and a key stored next to the data makes encryption useless. Check by eye: encrypt in transit with Transport Layer Security (TLS) and at rest for sensitive data, keep keys apart from data, and use no MD5 or ECB. **Thailand only**: a personal data controller must have security measures matched to risk, covering access control and monitoring for leak risk, under the Personal Data Protection Committee (PDPC) notification of 2022 (พ.ศ. 2565) issued under the Personal Data Protection Act (พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562) (S14, S15, S16, S17, S18)
6. **Know where your code and components come from, and prove they were not altered on the way.** Unchecked libraries, build pipelines and updaters are doors for attackers. Check by eye: a software bill of materials (SBOM) lists the components used, sources are trusted, signatures or hashes are verified, known vulnerabilities are fixed quickly, and nobody pushes code to production without a reviewer (S3, S19, S20, S21)
7. **Configure securely from the start and keep secrets out of code.** Open defaults and keys in code are the most common vulnerabilities. Check by eye: new environments are built by the same automated process, unused features are off, there are no default passwords, credentials are short-lived, and the source can be opened at any time without exposing secrets (S22, S23, S24)
8. **On failure, fail closed, log security events, and make sure someone is notified.** Unhandled errors open the way to attack, and an attack that leaves no log goes unseen. Check by eye: a failed transaction rolls back entirely, a central error handler exists, users see a generic message, logs record logins, denied permissions and config changes without secrets or personal data, and alert thresholds exist (S25, S26, S27, S28)

## Common mistakes
- Checking permission only on the screen or only by role, not by ownership → a user changes the ID in the request and sees someone else's data (S5, S7)
- Concatenating strings into database or system commands → an attacker commands the system (S8, S10)
- Embedding keys or passwords in code, config files or the pipeline → they leak along with the code history (S22, S23, S24)
- Using unmaintained libraries, not knowing what they pull in, or letting the pipeline be looser than the released system → code gets injected unnoticed (S19, S20, S21)
- Showing stack traces or detailed messages to users, or catching an error and carrying on → an attacker learns the system structure, or the system keeps running in a wrong state (S25, S28)
- Logging secrets, ID card numbers or personal data, or logging no security events at all → data leaks through logs and nothing can be investigated afterward (S26, S27)

## Use with
skills: `security-gate` · `security-audit` · `web-service-essentials` · `errors-and-logs` · `pdpa-compliance` · `security-operations` · playbook: `review` · `ship` · `new-project`

## Sources (checked 2026-11-27)
- S1 · A06:2025 Insecure Design, OWASP Top 10:2025 · https://top10.owasp.org/2025/A06_2025-Insecure_Design/ · principle 1
- S2 · Threat Modeling Manifesto · https://www.threatmodelingmanifesto.org/ · principle 1
- S3 · SP 800-218 Secure Software Development Framework (SSDF), National Institute of Standards and Technology (NIST) · https://csrc.nist.gov/pubs/sp/800/218/final · principles 1, 6
- S4 · Application Security Verification Standard (ASVS) 5.0.0, OWASP · https://asvs.owasp.org/ · principle 1 (requirement list for design and testing)
- S5 · A01:2025 Broken Access Control, OWASP Top 10:2025 · https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/ · principle 2
- S6 · Authorization Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html · principle 2
- S7 · API Security Top 10 2023 (API1 Broken Object Level Authorization), OWASP · https://api-security.owasp.org/editions/2023/en/0x11-t10/ · principle 2
- S8 · A05:2025 Injection, OWASP Top 10:2025 · https://top10.owasp.org/2025/A05_2025-Injection/ · principle 3
- S9 · Injection Prevention Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html · principle 3
- S10 · Query Parameterization Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html · principle 3
- S11 · A07:2025 Authentication Failures, OWASP Top 10:2025 · https://top10.owasp.org/2025/A07_2025-Authentication_Failures/ · principle 4
- S12 · SP 800-63B Digital Identity Guidelines: Authentication, NIST · https://pages.nist.gov/800-63-4/sp800-63b.html · principle 4 (15 / 64 characters, no forced composition, no forced periodic change)
- S13 · Authentication Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html · principle 4
- S14 · A04:2025 Cryptographic Failures, OWASP Top 10:2025 · https://top10.owasp.org/2025/A04_2025-Cryptographic_Failures/ · principle 5
- S15 · Cryptographic Storage Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html · principle 5
- S16 · ประกาศคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล เรื่อง มาตรการรักษาความมั่นคงปลอดภัยของผู้ควบคุมข้อมูลส่วนบุคคล พ.ศ. 2565 (PDPC notification on security measures of personal data controllers, 2022; copy of the text) · https://www.thaiairways.com/content/dam/thaiairways/pdf/good-corporate-governance/communication-to-enhance-good-corporate-governance-compliance/personal-data-protection-section/PDPA52.pdf · principle 5, Thailand only (compare with the Royal Gazette version from the Office of the Personal Data Protection Committee, สคส.)
- S17 · Thailand PDPC notifications, Legal Insight, PwC Thailand · https://www.pwc.com/th/en/pwc-tax-insights/2022/legal/eng/2022-pwc-legal-insight-01.pdf · principle 5, Thailand only
- S18 · PDPA alert: PDPC notifications (Sep 2022), Deloitte Thailand · https://www.deloitte.com/content/dam/assets-zone1/southeast-asia/en/docs/services/tax/2024/th-pdpa-alert-pdpc-notifications-sep2022.pdf · principle 5, Thailand only
- S19 · A03:2025 Software Supply Chain Failures, OWASP Top 10:2025 · https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/ · principle 6
- S20 · A08:2025 Software or Data Integrity Failures, OWASP Top 10:2025 · https://top10.owasp.org/2025/A08_2025-Software_or_Data_Integrity_Failures/ · principle 6
- S21 · SLSA (Supply-chain Levels for Software Artifacts) overview, OpenSSF · https://slsa.dev/spec/v1.0/about · principle 6
- S22 · A02:2025 Security Misconfiguration, OWASP Top 10:2025 · https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/ · principle 7
- S23 · Secrets Management Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html · principle 7
- S24 · The Twelve-Factor App: Config · https://12factor.net/config · principle 7
- S25 · A10:2025 Mishandling of Exceptional Conditions, OWASP Top 10:2025 · https://top10.owasp.org/2025/A10_2025-Mishandling_of_Exceptional_Conditions/ · principle 8
- S26 · A09:2025 Security Logging and Alerting Failures, OWASP Top 10:2025 · https://top10.owasp.org/2025/A09_2025-Security_Logging_and_Alerting_Failures/ · principle 8
- S27 · Logging Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html · principle 8
- S28 · Error Handling Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html · principle 8
