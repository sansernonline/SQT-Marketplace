# Principle · Operations: releases, deployment, monitoring, incidents, and postmortems
> A live system must ship often without drama, show problems before users report them, fix incidents fast, and learn from incidents without blaming people.

## What good work looks like
1. **Release often, in small pieces, through an automated pipeline.** Small pieces are easier to test and to trace to a cause, and each release carries low risk. · Check by eye: you see several recent release dates within one month and can see what changed in each (S1, S2, S3)
2. **Build once, tag the version, and never edit what was released.** A released version must be reproducible and immutable. To change it, issue a new version. · Check by eye: every version has a unique number and points back to its source code (S1, S4, S3)
3. **Always be able to roll back, and open to users in stages.** If the new version breaks, rolling back must be faster than fixing forward. Database changes ship separately from the app so a rollback point exists. · Check by eye: there is a record that a rollback was rehearsed, and the criteria for deciding to continue or stop are visible (S5, S6, S1)
4. **Separate "deploy" from "release", and clean up every feature switch.** Unfinished code can go to production hidden, but a leftover switch becomes debt. · Check by eye: every switch has an owner and a removal date (S7, S2, S5)
5. **Keep configuration and secrets apart from code.** Code must be shareable without leaking passwords, and secrets must be rotatable and permission-limited. · Check by eye: a search for passwords in the repository and in pipeline logs finds none (S8, S9, S1)
6. **Watch what users feel, and alert only on what needs action now.** Use the 4 golden signals (latency, traffic, errors, saturation). Too many alerts make people stop caring, including about real ones. · Check by eye: every alert can answer "who must do what now", and non-urgent items go to a dashboard (S10, S11, S12)
7. **Declare incidents early, with one incident commander and one communication channel.** Late declaration and many channels make people duplicate work and leave stakeholders unaware of the status. · Check by eye: each incident has one status document, updated regularly, that says clearly who is in charge (S13, S14, S15)
8. **Blameless postmortems that end with fixes that have owners and due dates.** If people are punished, they hide information and the same incident returns. Ask where the system made the mistake easy. · Check by eye: the document names no one as at fault, has a timeline, and every fix has an owner and a date and is tracked until closed (S16, S17, S15)
9. **(Thailand only) A personal-data breach must be assessed and reported on time.** Section 37(4) of the พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล (Personal Data Protection Act, PDPA) requires notifying the สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (Office of the Personal Data Protection Committee, สคส./PDPC) without delay and within 72 hours of becoming aware, unless the breach poses no risk to rights and freedoms. Data subjects must also be told if the risk is high. · Check by eye: the incident plan has a risk-assessment step and a channel for notifying สคส. (S18, S19, S20) · General principle, not legal advice
10. **Measure delivery with the 5 DORA metrics, as a team, never per person.** Throughput: change lead time (commit to production), deployment frequency, failed deployment recovery time. Instability: change fail rate (deployments needing immediate intervention) and deployment rework rate (unplanned deployments caused by a production incident). Speed alone hides a team that ships fast and breaks often, so read both groups together and watch the trend, not one number. Metrics used as individual targets get gamed. · Check by eye: a dashboard shows all 5 for the last quarter, each with its definition, and no person is ranked (S21)

## Common mistakes
- Release big batches rarely → when it breaks you cannot find the cause and must stop for a long time (S1, S2)
- Never rehearse rollback, or tie database changes to the app version → after a rollback the data is broken (S5, S6)
- Hard-code passwords in code or let them land in logs → passwords leak and cannot be rotated (S8, S9)
- Alert on everything measurable → people skip alerts, even for real incidents (S10, S11, S12)
- Postmortem hunts for someone to blame, or is written and nobody follows the fixes → data is incomplete and the same incident repeats (S16, S17, S15)
- Track only deployment frequency, or rank people by the metrics → speed rises while failures and rework hide, and numbers get gamed (S21)
- Feature switches pile up until nobody knows which are on → a hidden feature is turned on by accident (S7)

## Use with
skills: `cicd-and-release` · `infra-and-deploy` · `incidents-and-monitoring` · `errors-and-logs` · `project-docs` · playbook: `ship` · `incident`

## Sources (checked 2026-11-27)
- S1 · Release Engineering, Google SRE Book · https://sre.google/sre-book/release-engineering/ · Principle 1, 2, 3, 5(reproducible builds, frequent releases, config in the repository)
- S2 · Continuous delivery, DORA (Google Cloud) · https://dora.dev/capabilities/continuous-delivery/ · Principle 1, 4(small pieces, short-lived branches, 4 metrics)
- S3 · Continuous Delivery, Martin Fowler · https://martinfowler.com/bliki/ContinuousDelivery.html · Principle 1, 2
- S4 · Build, release, run, The Twelve-Factor App · https://12factor.net/build-release-run · Principle 2(immutable releases with an ID)
- S5 · Canarying Releases, Google SRE Workbook · https://sre.google/workbook/canarying-releases/ · Principle 3, 4
- S6 · Blue Green Deployment, Martin Fowler · https://martinfowler.com/bliki/BlueGreenDeployment.html · Principle 3(rollback, separate the database)
- S7 · Feature Toggle, Martin Fowler · https://martinfowler.com/bliki/FeatureToggle.html · Principle 4(remove switches)
- S8 · Config, The Twelve-Factor App · https://12factor.net/config · Principle 5
- S9 · Secrets Management Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html · Principle 5
- S10 · Monitoring Distributed Systems, Google SRE Book · https://sre.google/sre-book/monitoring-distributed-systems/ · Principle 6
- S11 · Alerting, Prometheus docs · https://prometheus.io/docs/practices/alerting/ · Principle 6
- S12 · Alerting on SLOs, Google SRE Workbook · https://sre.google/workbook/alerting-on-slos/ · Principle 6 (precision/recall)
- S13 · Managing Incidents, Google SRE Book · https://sre.google/sre-book/managing-incidents/ · Principle 7(declare early, roles, one document)
- S14 · Incident Response, Google SRE Workbook · https://sre.google/workbook/incident-response/ · Principle 7(one channel, rehearsal)
- S15 · Incident management handbook, Atlassian · https://www.atlassian.com/incident-management/handbook · Principle 7, 8
- S16 · Postmortem Culture, Google SRE Book · https://sre.google/sre-book/postmortem-culture/ · Principle 8
- S17 · Blameless PostMortems and a Just Culture, Etsy Code as Craft · https://www.etsy.com/codeascraft/blameless-postmortems/ · Principle 8
- S18 ·PDPA Section 37(4) summary, ก.ล.ต. (Securities and Exchange Commission, Thailand) · https://www.sec.or.th/TH/Documents/Seminars/seminar-151264-04.pdf · Principle 9
- S19 · Thailand's PDPC clarifies data breach notification, IAPP · https://www.iapp.org/news/a/thailand-s-pdpc-clarifies-data-breach-notification-requirements · Principle 9(72 hours)
- S20 · Thailand PDPC Notification on Data Breaches, Tilleke & Gibbins · https://www.tilleke.com/insights/thailand-pdpc-notification-on-data-breaches/2/ · Principle 9
- S21 · DORA software delivery metrics guide (5 metrics, throughput and instability groups) · https://dora.dev/guides/dora-metrics/ · Principle 10 · checked 2026-12-10 (year rework rate was added: not stated on the page, (รอยืนยัน · ภายนอก: DORA report year))
