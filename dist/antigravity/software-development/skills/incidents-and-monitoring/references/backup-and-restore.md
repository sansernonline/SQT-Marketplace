# Backup and Restore

Use when someone asks "do we have backups?", "how much data can we lose?", or "how fast can we get back?". Covers targets (RPO, RTO), the 3-2-1 rule, what to back up, restore drills, and what to do when a backup turns out broken.

## 1. Set targets first (per data store, not per system)

- **RPO (Recovery Point Objective)**: the most data you can lose, measured in time. "30 minutes of data" means the last good copy is at most 30 minutes old. NIST SP 800-34r1 defines it as the point in time to which data can be recovered given the most recent backup.
- **RTO (Recovery Time Objective)**: the longest the system may stay down. NIST says RTO must normally be shorter than MTD (Maximum Tolerable Downtime, what the owner can accept for the whole business process), because reprocessing time adds to it.
- Each component can have its own RPO and RTO. Ask the business owner, then write them down. Zero for both is costly and rarely needed (Microsoft Learn).
- Backup interval must be no longer than RPO. Restore time (copy back, replay, checks) must fit inside RTO. Measure it in a drill, do not guess (Microsoft Learn).

| Data store | Example RPO | Example RTO | Method that fits |
|---|---|---|---|
| Main database (orders, users) | 15 minutes (ตัวอย่าง) | 4 hours (ตัวอย่าง) | Base backup plus log archiving |
| Uploaded files | 24 hours (ตัวอย่าง) | 1 day (ตัวอย่าง) | Daily copy to object storage |
| Config and secrets | Every change (ตัวอย่าง) | 1 hour (ตัวอย่าง) | Version control plus a sealed secrets store |

These numbers only show the shape. The real values come from the owner.

## 2. The 3-2-1 rule

- **3** copies of important data: 1 primary and 2 backups.
- **2** different media types, to survive different hazards.
- **1** copy offsite (outside the building or the same site).

Source: CISA "Data Backup Options". In the cloud this can be: the primary database, a snapshot in the same provider, and a copy in another account or region (or another provider). Replication is not a backup: a corrupt row or a bad delete is copied to every replica (Google SRE book, Data Integrity). Diversity at each layer is the point.

## 3. What to back up and how

- **Database.** PostgreSQL documents three approaches: SQL dump, file-system-level backup, and continuous archiving with point-in-time recovery (PITR). A dump is simple and portable but restores only to the moment it ran. Continuous archiving can restore to a chosen moment, so pick it when RPO is shorter than the dump interval. Other engines (MySQL, MongoDB, managed services) have their own tools; read the vendor page before promising an RPO (รอยืนยัน · agent: open the vendor backup page for the engine in use).
- **Files.** Object storage with versioning, or scheduled copies. Back up the database rows that point at the files at the same time, or the two will not match after restore (Google SRE book).
- **Everything needed to rebuild.** Infrastructure code, config, TLS certificates, DNS records, and the keys that decrypt backups. NIST lists documentation and cryptographic key management among the items to protect. A backup you cannot decrypt is lost data.
- **Full vs incremental.** A full backup is simple to restore but slow. An incremental one is smaller, but a restore may need media from several runs (NIST SP 800-34r1).
- **Policy.** Write down minimum frequency, scope, storage location, rotation, and how copies go offsite (NIST SP 800-34r1).
- **Protect the copies.** Encrypt sensitive data and keep media physically secure (CISA). Keep at least one copy that a hacked production account cannot delete (immutable or offline). Feature names differ by provider (รอยืนยัน · agent: open the docs of the provider in use).

## 4. Restore drills

NIST SP 800-34r1: testing validates recovery capability, should run as close to the real environment as possible, and needs written test objectives and success criteria. Backup media should be tested regularly to confirm the files can be retrieved.

- **How often.** NIST says "regularly" and gives no number. Suggested start: a small restore test every month and a full rebuild drill every quarter (the quarterly rhythm matches `game-days.md`). This is a judgement, not a standard (รอยืนยัน · agent: confirm with the owner or the customer's own policy).
- **Automate the small test** where the platform offers it. AWS Backup has a "restore testing" feature that restores and validates on a schedule.
- **Never restore over production.** Restore into a separate environment.
- Drills also train people and expose gaps in the runbook (NIST). Feed findings back into `runbook-template.md`.

### Restore test checklist

- [ ] Pick the backup (the latest, plus one older at random). Note its timestamp.
- [ ] Start the clock. Restore into an isolated environment.
- [ ] Data check: row counts, newest record time, a few known records, file checksums.
- [ ] App check: the application starts and one key flow works on the restored data.
- [ ] Measure achieved RPO (now minus the newest restored record) and achieved RTO (clock time).
- [ ] Compare with the targets. The result is ผ่าน only if both are met.
- [ ] Record: date, who ran it, backup used, times, result, problems, fixes, next drill date.
- [ ] Fix the runbook and tear down the test environment.

## 5. When a backup is found broken

1. Tell the owner at once. Do not wait for a fix first.
2. Take a fresh backup of the live system now, and keep the broken one for study.
3. Test older copies to find the last good one. The gap between it and now is the real RPO you have today. Tell the owner that number.
4. Find the cause (job failed silently, disk full, key lost, wrong path, expired credential). Fix it, rerun the checklist, and add an alert for failed or missing backup jobs (`observability-basics.md`).
5. Write a postmortem (`postmortem-template.md`).

## Sources

- [NIST SP 800-34 Rev. 1 Contingency Planning Guide for Federal Information Systems (PDF)](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf) · viewed 2026-11-29
- [CISA Data Backup Options (3-2-1 rule)](https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf) · viewed 2026-11-29
- [Microsoft Learn: business continuity, high availability and disaster recovery](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery) · viewed 2026-11-29
- [AWS Well-Architected: disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) · viewed 2026-11-29
- [AWS Backup: restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html) · viewed 2026-11-29
- [PostgreSQL docs: backup and restore](https://www.postgresql.org/docs/current/backup.html) · viewed 2026-11-29
- [Google SRE book: Data Integrity](https://sre.google/sre-book/data-integrity/) · viewed 2026-11-29
