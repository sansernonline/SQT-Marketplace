# Principle · architecture, API and database
> A system's structure must absorb change and failure without breaking the people who use its API and data, and later readers must be able to see why it was designed this way.

## What good work looks like
1. **Record each major decision with its reason and the options not chosen** — Reasons are forgotten fast, so later readers either follow the decision blindly or reverse it and break what it protected · Check by eye: each Architecture Decision Record (ADR) states context, options, consequences and status; a superseded record stays and points to the new one, never overwritten (S1, S2, S3)
2. **Set quality goals as scenarios that pass or fail by measurement, before choosing a structure** — Speed, availability, security and cost pull against each other, and without written criteria the choice is made by feeling · Check by eye: each goal has a stimulus, a response and a measurable criterion, not a bare "fast" or "secure" (S4, S5, S6)
3. **Start with a simple structure split into modules by business function, and split into services only for a measurable reason** — The right boundaries are hard to see at the start, and splitting services adds distributed-system and operations load · Check by eye: a module has one job and hides its internals; changing one module does not force a change in another; if a service was split out, the reason is recorded (S7, S8, S9, S10)
4. **Design for failure** — In a distributed system failure cannot be avoided, and careless retries make a failing system fail harder · Check by eye: every cross-system call has a timeout; retries happen at one layer only, with random delay (jitter) and a capped number of rounds; a retried write has an idempotency mechanism (so repeats do no harm); non-critical parts fail while the main page still works (S11, S12, S13, S14)
5. **An API contract belongs to its users; after a change, existing users must not break** — Removing, renaming or retyping a field breaks code the users did not write, so define the contract before coding and only add, never remove · Check by eye: diff the new OpenAPI spec against the previous one; nothing is removed, renamed or retyped; anything to be retired is announced in advance (S15, S16, S17)
6. **API errors have one format, are machine-readable, and do not leak internal details** — Callers can tell whether to retry or fix the request, and attackers learn nothing about the system's structure · Check by eye: every endpoint returns the same error shape (for example per Request for Comments (RFC) 9457) with a stable code, no stack trace or table name, and full detail in the server-side log (S17, S18, S19)
7. **Let the database enforce correctness rules itself** — A rule in the database applies to every program, script and manual command, not only the code that checks it · Check by eye: required values are NOT NULL, values that must not repeat are UNIQUE, relationships are FOREIGN KEY and value ranges are CHECK, not left to app code alone (S20, S21, S22)
8. **Change the schema in small backward-compatible steps, and keep migrations as code in version control** — A live system cannot stop, and small steps are easy to roll back · Check by eye: a breaking change is split into add the new thing, move users over, then remove the old (expand, migrate, contract); every migration runs from an empty database with the same result (S23, S24, S25)

## Common mistakes
- Choose technology or structure by trend without writing quality goals → complexity that solves no real problem (S4, S8)
- Split into microservices before understanding the domain → wrong boundaries, chatty services, expensive to move later (S7, S8)
- Retry at every layer at once with no timeout or delay → load multiplies and the system keeps failing (S11, S12)
- Change an API by removing or renaming a field in the same version → existing users break without warning (S15, S16)
- Create an index on every column "just in case" → writes slow down and reads are not always faster; build indexes from real queries and drop unused ones (S26, S27, S28)
- Check data rules only in the screen or app code → scripts and background jobs can write bad data into the database (S20, S22)

## Use with
skills: `architecture` · `api-design` · `database-design` · `stack-sql` · `async-messaging` · `errors-and-logs` · `web-service-essentials` · `code-craft` · `pdpa-compliance` · playbook: `new-project` · `feature` · `refactor` · `performance`

## Sources (checked 2026-11-27)
- S1 · Documenting Architecture Decisions, Michael Nygard (Cognitect) · https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions · principle 1
- S2 · Architecture decision record, Azure Well-Architected Framework, Microsoft · https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record · principle 1
- S3 · Architectural Decision Records, adr.github.io · https://adr.github.io/ · principle 1
- S4 · Quality requirements (section 10), arc42 · https://docs.arc42.org/section-10/ · principle 2
- S5 · Azure Well-Architected Framework, Microsoft · https://learn.microsoft.com/en-us/azure/well-architected/ · principle 2
- S6 · International Organization for Standardization / International Electrotechnical Commission (ISO/IEC) 25010:2023 product quality model, ISO · https://www.iso.org/standard/78176.html · principle 2
- S7 · MonolithFirst, Martin Fowler · https://martinfowler.com/bliki/MonolithFirst.html · principle 3
- S8 · Microservices architecture style, Azure Architecture Center · https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices · principle 3
- S9 · Boundaries, cohesion, and loose coupling, Azure Architecture Center · https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis · principle 3
- S10 · Bounded Context, Martin Fowler · https://martinfowler.com/bliki/BoundedContext.html · principle 3
- S11 · Timeouts, retries and backoff with jitter, Amazon Builders' Library · https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter · principle 4
- S12 · Addressing Cascading Failures, Google Site Reliability Engineering (SRE) Book · https://sre.google/sre-book/addressing-cascading-failures/ · principle 4
- S13 · Reliability design principles, Azure Well-Architected Framework · https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles · principle 4
- S14 · Idempotent requests, Stripe API docs · https://docs.stripe.com/api/idempotent_requests · principle 4
- S15 · AIP-180 Backwards compatibility, Google API Improvement Proposals · https://google.aip.dev/180 · principle 5
- S16 · RESTful API Guidelines, Zalando · https://opensource.zalando.com/restful-api-guidelines/ · principle 5
- S17 · Azure REST API Guidelines, Microsoft · https://github.com/microsoft/api-guidelines/blob/vNext/azure/Guidelines.md · principle 5, 6
- S18 · RFC 9457 Problem Details for HTTP APIs, IETF · https://www.rfc-editor.org/rfc/rfc9457.html · principle 6
- S19 · Error Handling Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html · principle 6
- S20 · Constraints, PostgreSQL documentation · https://www.postgresql.org/docs/current/ddl-constraints.html · principle 7
- S21 · Primary and foreign key constraints, Microsoft SQL docs · https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints · principle 7
- S22 · A06:2025 Insecure Design, Open Worldwide Application Security Project (OWASP) Top 10:2025 · https://top10.owasp.org/2025/A06_2025-Insecure_Design/ · principle 7 (check at every layer)
- S23 · Evolutionary Database Design, Martin Fowler · https://martinfowler.com/articles/evodb.html · principle 8
- S24 · Parallel Change, Martin Fowler · https://martinfowler.com/bliki/ParallelChange.html · principle 8
- S25 · Online migrations at scale, Stripe · https://stripe.com/blog/online-migrations · principle 8
- S26 · Use The Index, Luke, Markus Winand · https://use-the-index-luke.com/sql/preface · Common mistakes (index from queries)
- S27 · Indexes, PostgreSQL documentation · https://www.postgresql.org/docs/current/indexes-intro.html · Common mistakes
- S28 · SQL Server index design guide, Microsoft · https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide · Common mistakes
