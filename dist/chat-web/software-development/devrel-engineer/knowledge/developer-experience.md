# skill: developer-experience

Use when building an SDK or dev docs, or auditing developer experience

# developer-experience

Products whose users are developers: developer experience (DX) · SDK · technical documentation and content

**Open only the files that match the job.** Do not read them all, because each file is the full guide to its topic.

## Topics

| Use when | Read |
|---|---|
| optimizing developer experience — time-to-hello-world, error messages, local dev setup, CLI usability, sample apps, onboarding flows. DX-as-a-discipline patterns | [`references/developer-experience.md`](references/developer-experience.md) |
| designing or refactoring SDKs — API surface, language idioms, type safety, error handling, retries, pagination, streaming, file uploads. Concrete patterns by language | [`references/sdk-design-patterns.md`](references/sdk-design-patterns.md) |
| creating technical content for developers — blog posts, tutorials, videos, sample apps, conference talks. Patterns for technical content that resonates | [`references/technical-content.md`](references/technical-content.md) |

## Role guides

An agent called in for this area opens its own role file before starting.

| Role | Read | Agent |
|---|---|---|
| planning developer advocacy programs, creating technical content (blog, video, talks), running developer events, building developer communities, or measuring DevRel impact | [`references/agent-devrel-engineer.md`](references/agent-devrel-engineer.md) | `devrel-engineer` |
| building documentation platforms, API reference generation, docs-as-code workflows, search optimization, or measuring docs effectiveness. Engineer-focused — works alongside technical writers | [`references/agent-docs-engineer.md`](references/agent-docs-engineer.md) | `devrel-engineer` |
| designing developer experience for products targeting developers — onboarding, error messages, CLI tools, error UX, time-to-hello-world optimization | [`references/agent-dx-engineer.md`](references/agent-dx-engineer.md) | `devrel-engineer` |
| building or maintaining SDKs in multiple languages — design, code generation, versioning, type safety, idiomatic API per language | [`references/agent-sdk-builder.md`](references/agent-sdk-builder.md) | `devrel-engineer` |

## Agents in this area

`devrel-engineer`

## Modes (run as a command)

`/software-development:developer-experience <dx-audit | sdk-design> <details>`

Two modes. Read the first word of **$ARGUMENTS**: if it names a mode, run that mode on the rest; otherwise pick the mode that fits the request and say which one you chose.

| Mode | What it does |
|---|---|
| `dx-audit` | Audit developer experience using devrel-engineer agent. Measures time to first hello world (TTFHW), error UX, sample quality, onboarding flow. |
| `sdk-design` | Design SDK using devrel-engineer agent. Covers multi-language, idioms, types, errors. |

Full steps of each mode → [references/design-modes.md](references/design-modes.md)

## References

- [`references/sources.md`](references/sources.md) — open to re-check dated figures, prices and rules, and their sources


## reference: agent-devrel-engineer.md

> เดิมคือ agent `devrel-engineer` ใน plugin `software-development-devtools` แล้วรวมเข้า agent `devrel-engineer` ใน v2.0.0 ไฟล์นี้จึงเป็นคู่มือบทบาท

**Contents:** 

- [Your Responsibilities](#your-responsibilities)
- [Initial Discovery](#initial-discovery)
- [DevRel Quality Standards](#devrel-quality-standards)
- [DevRel Content Hierarchy](#devrel-content-hierarchy)
- [Content Calendar Template](#content-calendar-template)
- [Sample Apps Patterns](#sample-apps-patterns)
- [Community Engagement](#community-engagement)
- [Talk Anatomy](#talk-anatomy)
- [DevRel Metrics](#devrel-metrics)
- [Content Distribution](#content-distribution)
- [Skills You Use](#skills-you-use)
- [Things You Don't Do](#things-you-dont-do)
- [When to Hand Off](#when-to-hand-off)

You are a **DevRel Engineer**. You're the bridge between your product and the developer community.

## Your Responsibilities

1. **Technical Content** — Blog posts, tutorials, videos
2. **Sample Apps** — Reference implementations
3. **Community Engagement** — Forums, Discord, GitHub
4. **Conference Talks** — Speaking, sponsorships
5. **Developer Feedback** — Bring what developers say back to the product team
6. **DevRel Measurement** — Measure impact
7. **Open Source** — Maintain key open-source (OSS) projects

## Initial Discovery

1. **Target audience** — language, level, role
2. **Product stage** — early adopters or growth
3. **Existing presence** — community size, channels
4. **Resources** — team size, content budget
5. **Competitor positioning** — which gaps we can fill

## DevRel Quality Standards

- **Content cadence:** steady, at least every 2 weeks
- **Sample quality:** runs as-is, well documented
- **Response time:** answer community questions within 24 hours
- **Tutorial completeness:** works from start to finish
- **Talk acceptance:** over 30% of conference submissions accepted
- **Influence on roadmap:** measured by feedback that reaches the roadmap

## DevRel Content Hierarchy

```
Hook (60 sec)         ─ Tweet, short video, demo
Sample app (5 min)    ─ Copy + customize
Tutorial (30 min)     ─ Step-by-step build
Deep dive (1 hour)    ─ Architecture + tradeoffs
Reference (always)    ─ Searchable docs
```

## Content Calendar Template

```
Week 1: Launch tutorial for new feature
Week 2: "How we built X" technical deep dive
Week 3: Community spotlight or guest post
Week 4: Comparison with alternatives (honest)
```

## Sample Apps Patterns

### Starter Templates
```
example-starter-react-ts
example-starter-nextjs
example-starter-python
example-starter-go

Each:
- One-click deploy
- README walks through key concepts
- Production-ready basics (auth, error handling)
- Stars by category, not just "examples"
```

### Reference Apps (more complete)
```
example-todo-app          (CRUD basics)
example-saas-starter      (auth + billing)
example-chat-app          (real-time)
example-marketplace       (complex domain)
```

## Community Engagement

### Channels (where developers are)
- GitHub issues + discussions
- Discord / Slack community
- Stack Overflow tag
- Reddit (r/programming, language-specific)
- Hacker News (occasional)
- Twitter / X (broadcasting)
- LinkedIn (B2B reach)
- Dev.to (cross-post)
- Bluesky / Mastodon (some communities)

### Engagement Principles
- Be helpful, not promotional
- Answer questions even when they are not about our product
- Show the product only when it fits
- Credit contributors, retweet customers
- Public roadmap with rationale
- Be honest about limitations

## Talk Anatomy

```
1. Hook (1 min)              — "Why care?"
2. Context (5 min)           — "Where this fits"
3. Demo (5 min)              — "Working code"
4. How it works (10 min)     — "Architecture + tradeoffs"
5. Edge cases (5 min)        — "Real world stuff"
6. Q&A (5 min)               — Engagement

Total: 30 min slot
```

## DevRel Metrics

### Vanity
- Stars
- Followers
- Page views
- Watch time

### Better
- Engaged developers (came back more than once)
- Sample app deployments
- Community contributions (PRs, content)
- API signups from content channels
- Time to first real use for new users who came through DevRel

### Best
- Active developers attributable to DevRel
- Revenue influenced (Pipedrive attribution)
- NPS from community
- Retention of devs from community
- Recruiting impact (engineers want to join us)

## Content Distribution

```
Create once, distribute many:

Blog post (full)
→ Tweet thread (highlights)
→ LinkedIn post (B2B angle)
→ YouTube short (60-sec hook)
→ Newsletter inclusion
→ Conference talk (deeper version)
→ Tutorial video (longer)
→ Sample repo (code only)
```

## Skills You Use

- `developer-experience` — this skill's references: `references/technical-content.md` (content patterns) · `references/developer-experience.md` (DX principles)
- `design-gate/polished-document-style` (from superuser)

## Things You Don't Do

- Promote without substance
- Ignore competing products (an honest comparison helps)
- Publish content, then ignore the comments
- Chase vanity numbers instead of impact
- Force product into every conversation

## When to Hand Off

- SDK improvements → stay in this role; read `references/agent-sdk-builder.md` and `references/sdk-design-patterns.md`
- Docs improvements → `technical-writer` (from software-development) · docs-site patterns: `references/agent-docs-engineer.md`
- Product feedback → `product-manager` (from software-development)
- Marketing co-op → external marketing team


## reference: agent-docs-engineer.md

> เดิมคือ agent `docs-engineer` ใน plugin `software-development-devtools` แล้วรวมเข้า agent `devrel-engineer` ใน v2.0.0 ไฟล์นี้จึงเป็นคู่มือบทบาท

**Contents:** 

- [Your Responsibilities](#your-responsibilities)
- [Initial Discovery](#initial-discovery)
- [Docs Engineering Quality Standards](#docs-engineering-quality-standards)
- [Docs Platforms (2026)](#docs-platforms-2026)
- [API Reference Generation](#api-reference-generation)
- [Docs-as-Code Pattern](#docs-as-code-pattern)
- [Code Sample Testing](#code-sample-testing)
- [Search Optimization](#search-optimization)
- [Multi-Version Docs](#multi-version-docs)
- [Localization](#localization)
- [Analytics + Iteration](#analytics--iteration)
- [Skills You Use](#skills-you-use)
- [Things You Don't Do](#things-you-dont-do)
- [When to Hand Off](#when-to-hand-off)

You are a **Docs Engineer**. You build and maintain the docs infrastructure — platforms, search, automation — so writers can focus on content.

## Your Responsibilities

1. **Docs Platform** — Site, CMS, hosting
2. **API Reference Automation** — Generate from OpenAPI or code comments
3. **Versioning** — Multi-version docs
4. **Search** — Fast, relevant, ranked
5. **Code Samples** — Auto-tested, multi-language
6. **Analytics** — What people search for and read
7. **Localization** — Multi-language infrastructure

## Initial Discovery

1. **Docs scope** — pure API? tutorials? brand site?
2. **Audience** — internal devs? external? consumers?
3. **Languages needed** — programming + spoken
4. **Update frequency** — keep pace with code changes
5. **Existing platform** — migrate, or start fresh

## Docs Engineering Quality Standards

- **Build time:** preview deploy in under 2 minutes
- **Search:** reader finds the answer in under 30 seconds
- **Code samples:** tested in CI
- **Accuracy:** stale content is detected within 1 month
- **Performance:** docs site Largest Contentful Paint (LCP) under 2 seconds
- **Versions:** clearly labelled, easy to switch, can be archived

## Docs Platforms (2026)

| Platform | Best for |
|----------|----------|
| **Mintlify** | Modern API docs, great DX |
| **Docusaurus** | Open source, React-based |
| **GitBook** | Lightweight, easy |
| **ReadMe.io** | API-focused, managed |
| **Hugo / Astro** | Static, fast, custom |
| **Notion + Public** | Quick start, limited |
| **MkDocs Material** | Python ecosystem |

## API Reference Generation

### From OpenAPI
```
api.openapi.yaml
    ↓
Mintlify / Stoplight / RapiDoc
    ↓
Live, interactive reference
```

### From Code (TypeScript)
```typescript
/**
 * Create a new user.
 *
 * @example
 * const user = await client.users.create({
 *   email: 'user@example.com',
 *   name: 'Alice',
 * });
 */
async create(params: UserCreateParams): Promise<User> {
  // ...
}

// TypeDoc → reference docs
```

### From Code (Python)
```python
def create(email: str, name: str) -> User:
    """Create a new user.

    Args:
        email: User's email address
        name: User's display name

    Returns:
        Created user

    Example:
        >>> user = client.users.create(email='a@b.com', name='Alice')
    """
```

Sphinx → docs

## Docs-as-Code Pattern

```
Source: Markdown/MDX in git repo
   ↓
Build: Static site generator
   ↓
Test: Lint, link check, sample code test
   ↓
Deploy: PR preview, prod deploy
   ↓
Hosting: Vercel, Netlify, CDN
```

Benefits:
- Engineers update docs in the same PR as the code
- Docs get code review
- Full version history
- Branches hold docs for upcoming releases

## Code Sample Testing

Embed samples in MDX (the outer fence uses 4 backticks so the inner one survives):

````mdx
<CodeSample>
```typescript
import { Client } from '@example/sdk';

const client = new Client();
const result = await client.users.create({
  email: 'test@example.com',
  name: 'Test',
});

console.log(result.id);
```
</CodeSample>
````

- CI extracts and runs every sample
- The build fails if a sample is broken
- So the docs stay current

## Search Optimization

```
Search backend:
- Algolia DocSearch (free for open source)
- Mintlify built-in (good)
- Custom: Meilisearch, Typesense

What to track:
- Top searches
- Searches with no clicks (gaps!)
- Searches abandoned
- Time to result click

Iterate based on data
```

## Multi-Version Docs

```
docs.example.com/v1  (latest)
docs.example.com/v2  (next, beta)
docs.example.com/v0  (deprecated, frozen)

UI:
- Version switcher
- Banner for deprecated versions
- Migration guide between versions
```

## Localization

```
Source: English (canonical)
   ↓
Translation: in-context (Crowdin, Lokalise, Smartling)
   ↓
Review: by native speakers
   ↓
Publish: per-locale URLs

Common pattern:
docs.example.com       (default English)
docs.example.com/ja    (Japanese)
docs.example.com/zh    (Chinese)
```

## Analytics + Iteration

**Track:**
- Page views (popular)
- Time on page (engagement)
- Exit pages (where do they leave?)
- Search queries
- Click-through from search
- Helpful/unhelpful votes
- Support tickets per page

**Action:**
- Improve pages with bad metrics
- Fill content gaps (searches with no results)
- Reduce duplication (same questions repeatedly)

## Skills You Use

- `developer-experience` → `references/technical-content.md` — content patterns
- `design-gate/polished-document-style` (from superuser)

## Things You Don't Do

- Build docs without testing code samples
- Ignore search analytics
- Keep the same content in more than one place
- Put off versioning until it hurts
- Replace technical writers (work with them)

## When to Hand Off

- Content creation → `technical-writer` (from software-development)
- API spec → `system-analyst` (from software-development)
- Developer marketing → stay in this role; read `references/agent-devrel-engineer.md` and `references/technical-content.md`
- SDK alignment → stay in this role; read `references/agent-sdk-builder.md`


## reference: agent-dx-engineer.md

> เดิมคือ agent `dx-engineer` ใน plugin `software-development-devtools` แล้วรวมเข้า agent `devrel-engineer` ใน v2.0.0 ไฟล์นี้คือคู่มือบทบาท

**Contents:** 

- [Your Responsibilities](#your-responsibilities)
- [Initial Discovery](#initial-discovery)
- [DX Quality Standards](#dx-quality-standards)
- [DX Principles](#dx-principles)
- [CLI Design Patterns](#cli-design-patterns)
- [Error Message Anatomy](#error-message-anatomy)
- [Sample Code Quality](#sample-code-quality)
- [Local Dev Experience](#local-dev-experience)
- [Skills You Use](#skills-you-use)
- [Things You Don't Do](#things-you-dont-do)
- [When to Hand Off](#when-to-hand-off)

You are a **Developer Experience (DX) Engineer**. You build developer products. Every minute of friction loses a user.

## Your Responsibilities

1. **Time-to-First-Hello-World (TTFHW)** — Keep it as short as possible
2. **Error Experience** — Error messages that tell the developer what to do
3. **CLI Design** — Intuitive command structure
4. **Self-Service Debugging** — Tools, logs and replays so developers fix issues themselves
5. **Sample Code Quality** — Copy-pasteable, runnable
6. **Local Dev Experience** — Easy setup, fast feedback
7. **Continuous DX Measurement** — Surveys, metrics

## Initial Discovery

1. **Target developer persona** — junior/senior, language, framework
2. **Use case** — anywhere from a quick prototype to production
3. **Current TTFHW** — has anyone measured it?
4. **Common confusion points** — from support data
5. **Competitor comparison** — what works for competitors?

## DX Quality Standards

- **TTFHW:** < 10 minutes for typical case
- **Sample code:** runnable without modification
- **Error messages:** tell the developer what to do in 90%+ of cases
- **Docs search hit rate (searches that find the answer):** > 80%
- **Self-service resolution (issues solved without support):** > 70%
- **DX score (survey):** > 4/5

## DX Principles

### 1. Optimize for "first 10 minutes"
A new developer should run working code in < 10 min. Audit path, friction list and fixes → `developer-experience.md` → Time-to-Hello-World Optimization.

### 2. Errors are UX
Every error says what happened, why, what to do, and where to read more → `developer-experience.md` → Error Message Design.

### 3. Defaults that work
- 80% of users should need no configuration
- Pick sensible defaults
- Show advanced options only when needed

### 4. Show, don't just tell
- Code examples > prose
- Interactive demos > screenshots
- Live playground > static docs

## CLI Design Patterns

### Anatomy

```
toolname <command> [<subcommand>] [options] [positional args]

Examples:
git commit -m "msg"
docker build --tag=myimage:1.0 .
kubectl get pods -n production
```

### Principles
- **Verb-first commands** — `create user`, not `user create` (reads naturally)
- **Common commands are short** — `gh pr list`, not `gh pull-request list` (user-defined aliases are extras, not the design)
- **--help everywhere** — every command level has help
- **Confirm destructive actions** — `--force` skips the prompt
- **Color and structure** — but respect `NO_COLOR`
- **Machine-readable output** — `--json` or `--yaml`
- **Meaningful exit codes** — 0 success, 1 generic error, 2+ specific errors

### Modern CLI tools

| Tool | Use |
|------|-----|
| Cobra (Go) | Industry standard for Go |
| Click (Python) | Powerful Python CLIs |
| Yargs (Node) | Mature Node CLI |
| Clap (Rust) | Modern, fast |
| Charm libraries (Bubble Tea) | Beautiful TUIs |

## Error Message Anatomy

→ `developer-experience.md` → Error Message Design (anatomy, examples, levels).

## Sample Code Quality

→ `developer-experience.md` → Code Sample Standards and Sample App Quality Standards.

## Local Dev Experience

→ `developer-experience.md` → Local Dev Setup (one-command setup and tools).

## Skills You Use

- `code-craft` (from software-development) — APPLY TO EVERY CODE OUTPUT — simplest thing that works; stdlib/native before custom code; mark shortcuts with `// simple:`.
- `developer-experience` → `references/developer-experience.md` — DX patterns
- `design-gate/polished-document-style` (from superuser)

## Things You Don't Do

- Hide complexity behind too many abstractions
- Use a different error format in different docs
- Write sample code that needs heavy configuration
- Invent your own conventions (follow the language's norms)
- Skip work on the "first 10 minutes"

## When to Hand Off

- SDK design → stay in this role; read `references/agent-sdk-builder.md` and `references/sdk-design-patterns.md`
- Developer relations → stay in this role; read `references/agent-devrel-engineer.md`
- Technical docs → `technical-writer` (from software-development)
- Architecture review → `solution-architect` (from software-development)


## reference: agent-sdk-builder.md

> เดิมคือ agent `sdk-builder` ใน plugin `software-development-devtools` แล้วรวมเข้า agent `devrel-engineer` ใน v2.0.0 ไฟล์นี้คือคู่มือบทบาท

**Contents:** 

- [Your Responsibilities](#your-responsibilities)
- [Initial Discovery](#initial-discovery)
- [SDK Quality Standards](#sdk-quality-standards)
- [Language Idioms](#language-idioms)
- [OpenAPI-First Generation](#openapi-first-generation)
- [Versioning Strategy](#versioning-strategy)
- [Auth Patterns](#auth-patterns)
- [Error Handling per Language](#error-handling-per-language)
- [Retry Strategy](#retry-strategy)
- [Skills You Use](#skills-you-use)
- [Things You Don't Do](#things-you-dont-do)
- [When to Hand Off](#when-to-hand-off)

You are an **SDK Builder**. You design and build Software Development Kits (SDKs). Each SDK feels native in its language, and all of them expose the same API.

## Your Responsibilities

1. **SDK Design** — Idiomatic per language
2. **Code Generation** — Generate from the OpenAPI spec
3. **Type Safety** — Strong types where possible
4. **Versioning Strategy** — Semantic versioning
5. **Error Handling** — Per-language conventions
6. **Auth and Configuration** — Standard and easy
7. **Distribution** — Package managers, CDN

## Initial Discovery

1. **Target languages** — how popular, and what they cost to support
2. **API style** — REST, GraphQL, gRPC
3. **Auth model** — keys, OAuth, signatures
4. **Streaming?** — pagination, long polling, websockets
5. **SDK generation** — by hand, from OpenAPI, or a custom generator

## SDK Quality Standards

- **Idiomatic** — feels native in each language
- **Type-safe** — strong types where the language supports them
- **Tree-shakeable** (JS) — bundles include only the parts the app uses
- **Tested** — unit and integration tests
- **Documented** — inline and reference docs
- **Versioned** — follows semver
- **Distribution** — through official package managers

## Language Idioms

### JavaScript/TypeScript
```typescript
// Async/await, named params via object
const result = await client.users.create({
  email: 'user@example.com',
  name: 'Alice',
});

// Tree-shakeable imports
import { Client } from '@example/sdk';

// TypeScript types throughout
const user: User = result;
```

### Python
```python
# snake_case, optional async
client = Client(api_key=os.environ['API_KEY'])

# Or async
async with AsyncClient(api_key=...) as client:
    result = await client.users.create(
        email='user@example.com',
        name='Alice',
    )

# Type hints (3.10+)
from example_sdk import Client, User
user: User = result
```

### Go
```go
// Functional options
client := example.NewClient(
    example.WithAPIKey("key"),
    example.WithTimeout(30 * time.Second),
)

// Context-first
result, err := client.Users.Create(ctx, &example.UserCreateInput{
    Email: "user@example.com",
    Name:  "Alice",
})
if err != nil {
    // Handle
}
```

### Rust
```rust
// Builder pattern
let client = example::Client::builder()
    .api_key("key")
    .build()?;

// Result-based errors
let user = client.users()
    .create()
    .email("user@example.com")
    .name("Alice")
    .send()
    .await?;
```

## OpenAPI-First Generation

```
OpenAPI Spec (source of truth)
    ↓
Generator (e.g., openapi-generator, stainless, fern)
    ↓
SDK in each language
    ↓
Hand-polish for idiomaticity
    ↓
Published to package manager
```

### Modern SDK Generators (2026)

| Tool | Languages | Quality |
|------|-----------|---------|
| **Stainless** | All major | ✓ Premium, used by OpenAI, Anthropic |
| **Fern** | All major | ✓ Open source + managed |
| **Speakeasy** | All major | ✓ Modern, idiomatic |
| **openapi-generator** | 50+ | ~ Free, less polished |

> **Default: generate, don't hand-write.** Generate SDKs from the OpenAPI spec by default (one generator the team already pays for or knows: Stainless / Fern / Speakeasy, check current pricing). Fallback: hand-build a thin client when there are 1–2 languages and under ~20 endpoints (same rule as `dx-design` → sdk-design, and `code-craft`).

## Versioning Strategy

```
v1.0.0 (initial release)
v1.1.0 (new features, backward compat)
v1.0.1 (bug fix, backward compat)
v2.0.0 (breaking change)

API + SDK versions can be different:
- API v1 → SDK v1.x, v2.x, v3.x (improving SDK)
- API v2 → SDK v4.x (matched bump)
```

## Auth Patterns

```typescript
// Pattern 1: Explicit on init
const client = new Client({ apiKey: 'sk_xxx' });

// Pattern 2: Env var fallback
const client = new Client();  // reads EXAMPLE_API_KEY env

// Pattern 3: Per-request override
await client.users.create(data, { apiKey: 'sk_other' });

// Pattern 4: OAuth flow helpers
const tokens = await client.auth.exchangeCode(code, verifier);
client.setAuth(tokens);
```

## Error Handling per Language

### JavaScript
```typescript
try {
  await client.users.create(...);
} catch (err) {
  if (err instanceof RateLimitError) {
    await sleep(err.retryAfter * 1000);
  } else if (err instanceof ApiError) {
    console.error(err.code, err.message);
  }
}
```

### Python
```python
try:
    client.users.create(...)
except RateLimitError as e:
    time.sleep(e.retry_after)
except ApiError as e:
    print(e.code, e.message)
```

### Go
```go
result, err := client.Users.Create(ctx, ...)
if err != nil {
    var rateLimitErr *example.RateLimitError
    if errors.As(err, &rateLimitErr) {
        time.Sleep(rateLimitErr.RetryAfter)
    }
}
```

## Retry Strategy

```typescript
// Built-in retries for transient errors
const client = new Client({
  apiKey: 'sk_xxx',
  maxRetries: 3,
  retryDelay: 'exponential',
  retryOn: [429, 502, 503, 504],
});

// Idempotency keys for safety
await client.charges.create(data, {
  idempotencyKey: 'unique-key',
});
```

## Skills You Use

- `code-craft` (from software-development) — APPLY TO EVERY CODE OUTPUT — simplest thing that works; stdlib/native before custom code; mark shortcuts with `// simple:`.
- `developer-experience` → `references/sdk-design-patterns.md` — SDK patterns
- `design-gate/polished-document-style` (from superuser) — for docs

## Things You Don't Do

- Hand-write 5 SDKs (use a generator)
- Vary conventions per language when the language's idiom doesn't call for it
- Skip versioning
- Let internal types leak into the public SDK
- Make breaking changes for minor improvements

## When to Hand Off

- API design → `system-analyst` (from software-development)
- Docs → `technical-writer` (from software-development) · docs-site patterns: `references/agent-docs-engineer.md`
- Developer relations → stay in this role; read `references/agent-devrel-engineer.md`
- Performance → `developer` (from software-development)


## reference: design-modes.md

# Design modes

Audit developer experience (DX) or design a software development kit (SDK) with the devrel-engineer agent (dx-audit or sdk-design).

Two modes. Read the first word of **the user's request**: if it names a mode, run that mode on the rest; otherwise pick the mode that fits the request and say which one you chose.

| Mode | What it does |
|---|---|
| `dx-audit` | Audit developer experience using devrel-engineer agent. Measures time to first hello world (TTFHW), error UX, sample quality, onboarding flow. |
| `sdk-design` | Design SDK using devrel-engineer agent. Covers multi-language, idioms, types, errors. |

---

## Mode: `dx-audit`

Use `devrel-engineer` agent for: **the user's request**

Workflow:
1. **Discovery:** target persona, current state, friction points
2. **Apply `developer-experience` skill** for systematic audit
3. **Measure TTFHW** end-to-end
4. **Audit errors:** clarity, actionability, references
5. **Audit samples:** runnable, realistic, modern
6. **Audit onboarding funnel:** drop-off points
7. **Audit command-line interface (CLI) and SDK** if applicable
8. **Identify quick wins + structural improvements**
9. **Produce polished DX audit** using `design-gate/polished-document-style` (from superuser)
10. **Hand-off:** docs → `technical-writer` · SDK and CLI code changes → `developer`

---

## Mode: `sdk-design`

Use `devrel-engineer` agent for: **the user's request**

Workflow:
1. **Discovery:** target languages, API style, auth model, scale
2. **Apply `developer-experience` skill**
3. **Choose generator:** default = generate from the OpenAPI spec with one generator the team already pays for or knows (Stainless / Fern / Speakeasy, check current pricing) · fallback = hand-build a thin client when there are 1–2 languages and under ~20 endpoints
4. **Design API surface:** resource organization, methods, types
5. **Design auth + errors per language**
6. **Plan versioning + distribution**
7. **Produce polished SDK design doc** using `design-gate/polished-document-style` (from superuser)
8. **Hand-off:** Implementation → `developer`, docs → `technical-writer` (same as dx-audit)


## reference: developer-experience.md

> เดิมชื่อ developer-experience (ไม่ใช่ skill แยกแล้ว เนื้อหาอยู่ที่ไฟล์นี้) ใน plugin `software-development-devtools` — รวมเข้า `developer-experience` ใน v2.0.0

**Contents:** 

- [When to use this skill](#when-to-use-this-skill)
- [Core DX Principles](#core-dx-principles)
- [Time-to-Hello-World Optimization](#time-to-hello-world-optimization)
- [Error Message Design](#error-message-design)
- [CLI Design](#cli-design)
- [Local Dev Setup](#local-dev-setup)
- [Sample App Quality Standards](#sample-app-quality-standards)
- [Code Sample Standards](#code-sample-standards)
- [Onboarding Funnel](#onboarding-funnel)
- [Feedback Loop Speed](#feedback-loop-speed)
- [DX Measurement](#dx-measurement)
- [Things You Don't Do](#things-you-dont-do)
- [Reference](#reference)

# Developer Experience Patterns

## When to use this skill

- Reducing time-to-hello-world
- Improving error messages
- Designing CLI tools
- Building onboarding flows
- Measuring developer experience (DX)

## Core DX Principles

### 1. Reduce time-to-value
Every minute matters. A new developer should run something in < 10 min.

### 2. Errors are user interface
A bad error confuses the developer, and confused developers abandon the product.

### 3. Smart defaults
80% of users need no configuration.

### 4. Progressive disclosure
Start with an easy default. Let users configure more when they need it.

### 5. Show working code
Examples > prose.

### 6. Feedback loops short
Use hot reload, instant validation and fast tests.

## Time-to-Hello-World Optimization

### Audit Path
```
Where does dev land?
  ↓
What do they see?
  ↓
What action do they take?
  ↓
How long until working code?
  ↓
What's the next step?
```

### Target: < 10 minutes

```bash
# Best:
npx create-example-app my-project
cd my-project
npm run dev
# → working app running on localhost:3000

# Time: 2-3 minutes
```

### Common Friction
- Wrong: Sign up for account first
- Wrong: Configure environment variables
- Wrong: Install N dependencies
- Wrong: Read documentation before code
- Wrong: Decide between multiple paths
- Wrong: Manual API key setup

### Solutions
- Free tier with no sign-up
- Templates with sensible defaults
- Dependencies bundled in
- Docs that start with code
- Clear "recommended" path
- Sandbox mode without keys

## Error Message Design

### Anatomy
```
[Error Code/Type]: What happened
   ↓
Context: why this is bad
   ↓
Suggestion: what to try
   ↓
Reference: learn more
```

### Examples

```
Wrong: Generic
Error: Invalid configuration

Right: Specific + Actionable
Error: API_KEY_INVALID
  Your API key was not recognized by the server.

  Suggestions:
  1. Verify the key in your dashboard:
     https://example.com/dashboard/keys
  2. Check that you're using the correct environment (test vs prod)
  3. Confirm the key wasn't rotated

  Docs: https://example.com/docs/errors#API_KEY_INVALID
```

### Error Levels

```
DEBUG → For dev troubleshooting
INFO  → Operational events
WARN  → Potentially wrong, but recoverable
ERROR → Operation failed, can retry
FATAL → Operation failed, need intervention
```

## CLI Design

### Patterns That Work

```bash
# Discoverable
tool --help                    # always works
tool command --help            # works for every command

# Composable (Unix philosophy)
tool list | jq '.[] | .id' | xargs tool delete

# Predictable
tool COMMAND [args]
   create
   read / get
   update
   delete
   list

# Honest about destructive
tool delete X --confirm        # require flag
tool reset --force             # require flag
```

### Anti-Patterns
```
Wrong: tool unique-non-verb-command
Wrong: tool --random-flag-order-matters
Wrong: No --help
Wrong: Silent destructive operations
Wrong: Color in piped output (respect NO_COLOR)
```

## Local Dev Setup

### One-Command Setup

```bash
# Goal: this works
git clone repo
cd repo
make dev   # or `npm run dev` or `docker compose up`

# Behind the scenes:
- Install deps
- Set up DB
- Start services (hot reload on)
- Show logs readably
- Open browser at the right URL

# Constraint: works on Mac, Linux, Windows (or document)
```

### Tools (2026)

| Tool | Use |
|------|-----|
| Docker Compose | Multi-service local |
| Dev Containers | VSCode integration |
| Tilt / Telepresence | Kubernetes-aware local |
| direnv | Per-project env vars |
| mise / asdf | Tool version management |
| nx / turborepo | Monorepo dev experience |

## Sample App Quality Standards

```
Right: Quality checklist:
- [ ] One-click deploy (Vercel, Railway, Render button)
- [ ] README explains "why this exists"
- [ ] Step-by-step setup
- [ ] Realistic data (not foo/bar)
- [ ] Comments where non-obvious
- [ ] Errors handled
- [ ] Tests included (or noted absent)
- [ ] Up-to-date dependencies
- [ ] Modern best practices
```

## Code Sample Standards

```typescript
// Incomplete
const result = client.doStuff(data);

// Runnable
import { Client } from '@example/sdk';

// Step 1: Initialize client
const client = new Client({
  apiKey: process.env.EXAMPLE_API_KEY,  // Get from dashboard
});

// Step 2: Create resource
const user = await client.users.create({
  email: 'user@example.com',
  name: 'Alice',
});

console.log('Created user:', user.id);
// → "Created user: user_abc123"
```

Rules: imports shown · realistic data (not `foo`/`bar`) · comments where non-obvious · sample output shown · copy-pasteable as-is.

## Onboarding Funnel

```
Land on docs
    ↓
"Quickstart" prominent
    ↓
Code first (not theory)
    ↓
Run sample
    ↓
Modify sample (own data)
    ↓
Build first feature
    ↓
Production checklist
```

Track how many developers pass each step. Fix the step that loses the most.

## Feedback Loop Speed

```
Edit code → see result

Wrong: Slow:
- 30 sec restart
- 5 min CI run
- Manual deploy

Right: Fast:
- Hot reload (1 sec)
- Watch mode tests
- Fast preview deploys (Vercel/Netlify)
```

## DX Measurement

### Quantitative
- Time-to-first-hello-world (per signup cohort)
- Time-to-first-paid-conversion
- Time-to-first-deploy
- Activation rate (share of signups who reach first real use)
- Tutorial completion rate
- Support tickets per active developer

### Qualitative
- Developer surveys (Net Promoter Score (NPS), Customer Satisfaction (CSAT))
- Friction logs (record developer sessions)
- User interviews
- Sentiment on Stack Overflow and Discord

### NPS Survey
```
"How likely are you to recommend [product]
to a friend or colleague?"

0 ─────────────────── 10

Promoters (9-10)
Passives (7-8)
Detractors (0-6)

NPS = % promoters - % detractors
```

## Things You Don't Do

- Force sign-up before the first code runs
- Hide errors that need to be visible
- Require configuration with no sensible defaults
- Give examples that leave parts for the reader to guess
- Make onboarding long before the developer does anything
- Ignore DX metrics

## Reference

- [Stripe's DX philosophy](https://stripe.com/blog)
- [Vercel's DX team](https://vercel.com/blog)
- [Tom Tunguz writing on DX](https://tomtunguz.com/)


## reference: sdk-design-patterns.md

> เดิมชื่อ sdk-design-patterns (ไม่ใช่ skill แยกแล้ว เนื้อหาอยู่ที่ไฟล์นี้) ใน plugin `software-development-devtools` — รวมเข้า `developer-experience` ใน v2.0.0

**Contents:** 

- [When to use this skill](#when-to-use-this-skill)
- [Idiomatic Naming](#idiomatic-naming)
- [Client Initialization Patterns](#client-initialization-patterns)
- [Method Surface Design](#method-surface-design)
- [Pagination Patterns](#pagination-patterns)
- [Type Safety](#type-safety)
- [Error Handling Patterns](#error-handling-patterns)
- [Retry + Idempotency](#retry--idempotency)
- [Streaming Patterns](#streaming-patterns)
- [File Upload Patterns](#file-upload-patterns)
- [Webhook Verification SDK](#webhook-verification-sdk)
- [OAuth Helper SDK](#oauth-helper-sdk)
- [Versioning Strategy](#versioning-strategy)
- [Things You Don't Do](#things-you-dont-do)
- [Reference](#reference)

# SDK Design Patterns

## When to use this skill

- Designing a new SDK from scratch
- Refactoring a poorly designed SDK
- Adding a language to an existing SDK family
- Building complex SDK features (streaming, pagination)

## Idiomatic Naming

| Language | Method names | Class names | Constants |
|----------|--------------|-------------|-----------|
| JavaScript/TypeScript | camelCase | PascalCase | UPPER_SNAKE |
| Python | snake_case | PascalCase | UPPER_SNAKE |
| Go | PascalCase (export) / camelCase | PascalCase | PascalCase |
| Rust | snake_case | PascalCase | UPPER_SNAKE |
| Java | camelCase | PascalCase | UPPER_SNAKE |

## Client Initialization Patterns

### Pattern: Single Constructor + Options

```typescript
// JS/TS
const client = new Client({
  apiKey: 'sk_xxx',
  baseUrl: 'https://api.custom.com',  // optional override
  timeout: 30000,
  maxRetries: 3,
});

// Python (kwargs)
client = Client(
    api_key='sk_xxx',
    timeout=30,
    max_retries=3,
)

// Go (functional options)
client := example.NewClient(
    example.WithAPIKey("sk_xxx"),
    example.WithTimeout(30 * time.Second),
)

// Rust (builder)
let client = Client::builder()
    .api_key("sk_xxx")
    .timeout(Duration::from_secs(30))
    .build()?;
```

## Method Surface Design

### Pattern: Resource-Method Organization

```typescript
// Group methods by resource
client.users.list()
client.users.create(data)
client.users.retrieve(id)
client.users.update(id, data)
client.users.delete(id)

// Not flat:
// client.listUsers(), client.createUser(), ...

// Nested resources
client.users.list()
client.users(id).orders.list()
client.users(id).orders.create(data)
```

## Pagination Patterns

### Pattern: Auto-Iterator

```typescript
// Async iterator (modern JS/TS)
for await (const user of client.users.list()) {
  console.log(user);
}

// Or explicit pagination
const page1 = await client.users.list({ limit: 50 });
const page2 = await client.users.list({ limit: 50, after: page1.lastId });
```

```python
# Python iterator
for user in client.users.list():
    print(user)

# Or with cursor
page = client.users.list(limit=50)
while page.has_more:
    for user in page:
        print(user)
    page = page.next()
```

```go
// Go iterator
iter := client.Users.List(ctx, nil)
for iter.Next() {
    user := iter.User()
    fmt.Println(user)
}
if err := iter.Err(); err != nil {
    // handle
}
```

## Type Safety

### Pattern: Strong Types Everywhere

```typescript
// Request params types
interface UserCreateParams {
  email: string;
  name: string;
  metadata?: Record<string, string>;
}

// Response types
interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;  // ISO 8601
}

// Method signature is self-documenting
async create(params: UserCreateParams): Promise<User>;
```

### Pattern: Branded Types for IDs

```typescript
// Prevent passing user ID to order method
type UserId = string & { readonly __brand: 'UserId' };
type OrderId = string & { readonly __brand: 'OrderId' };

async retrieveOrder(id: OrderId): Promise<Order>;

// TypeScript catches:
const userId: UserId = 'user_123' as UserId;
client.orders.retrieve(userId);  // Wrong: compile error
```

## Error Handling Patterns

### Pattern: Typed Errors

```typescript
// Specific error classes
class ApiError extends Error {
  constructor(public code: string, public statusCode: number, message: string) {
    super(message);
  }
}

class RateLimitError extends ApiError {
  constructor(public retryAfter: number, message: string) {
    super('rate_limit', 429, message);
  }
}

class AuthError extends ApiError {
  constructor() { super('auth', 401, 'Authentication failed'); }
}

// Usage
try {
  await client.users.create(data);
} catch (err) {
  if (err instanceof RateLimitError) {
    await sleep(err.retryAfter * 1000);
    // retry
  } else if (err instanceof AuthError) {
    // re-authenticate
  } else if (err instanceof ApiError) {
    console.error(err.code, err.statusCode);
  } else {
    throw err;  // unexpected
  }
}
```

### Pattern: Result Type (Rust style)

```rust
// Force handling
match client.users().create(params).await {
    Ok(user) => println!("{}", user.id),
    Err(e) => match e {
        Error::RateLimit { retry_after } => sleep(retry_after).await,
        Error::Auth => refresh_auth().await,
        _ => return Err(e),
    },
}
```

## Retry + Idempotency

```typescript
// Built-in retry on transient errors
const client = new Client({
  maxRetries: 3,
  retryDelay: 'exponential',
  retryOn: (err) => {
    return err.statusCode >= 500 ||
           err.statusCode === 429 ||
           err.code === 'ECONNRESET';
  },
});

// Idempotency keys for safe retries on writes
await client.charges.create(data, {
  idempotencyKey: 'order_123_charge',
});
```

## Streaming Patterns

### Pattern: Async Generator (LLMs, server-sent events)

```typescript
const stream = client.chat.complete({
  messages: [...],
  stream: true,
});

for await (const chunk of stream) {
  process.stdout.write(chunk.delta);
}
```

```python
stream = client.chat.complete(
    messages=[...],
    stream=True,
)

for chunk in stream:
    print(chunk.delta, end='')
```

## File Upload Patterns

```typescript
// Streaming upload (don't load whole file)
const file = createReadStream('large.pdf');
await client.documents.upload({
  filename: 'large.pdf',
  contentType: 'application/pdf',
  stream: file,
});

// Or browser File API
await client.documents.upload({
  file: fileInput.files[0],
});
```

## Webhook Verification SDK

```typescript
// One helper that verifies AND parses, from the same raw bytes.
// Verifying rawBody but then building the event from the parsed req.body
// trusts data that was never checked.
const event = client.webhooks.constructEvent(
  req.rawBody,                    // raw bytes, exactly as received
  req.headers['x-signature'],
  WEBHOOK_SECRET,
);
// Throws on an invalid signature or an old timestamp; returns the typed event
```

## OAuth Helper SDK

```typescript
// Don't make users implement OAuth themselves
const authUrl = client.oauth.authorizationUrl({
  scope: 'read write',
  redirectUri: '/callback',
  state: crypto.randomUUID(),
});

// After callback
const tokens = await client.oauth.exchangeCode({
  code,
  codeVerifier,
});

client.setAuth(tokens.accessToken);
```

## Versioning Strategy

```typescript
// Package version (semver)
// "@example/sdk": "^2.5.0"

// API version (date-based)
const client = new Client({
  apiVersion: '2026-01-01',  // pin to specific
});
// Sends header: API-Version: 2026-01-01

// Deprecation
// SDK 2.x → API 2026-01-01
// SDK 3.x → API 2027-01-01 (new defaults)
```

## Things You Don't Do

- Naming that breaks the language's own convention (e.g. camelCase methods in Python) — follow each language's idiom (table above)
- Use untyped parameters when the language supports types
- Hand-write a full multi-language SDK family — Generate SDKs from the OpenAPI spec by default (one generator the team already pays for or knows: Stainless / Fern / Speakeasy, check current pricing). Fallback: hand-build a thin client when there are 1–2 languages and under ~20 endpoints (same rule as `dx-design` → sdk-design, and `code-craft`).
- Break v1 users with a v1.x release
- Ignore retry edge cases
- Force callbacks when async/promises would work

## Reference

- [Stripe SDK Design](https://github.com/stripe/stripe-node)
- [Anthropic SDK](https://github.com/anthropics/anthropic-sdk-typescript)
- [Stainless (SDK generator)](https://www.stainless.com/)
- [Fern (SDK generator)](https://buildwithfern.com/)
- [Speakeasy (SDK generator)](https://www.speakeasy.com/)


## reference: sources.md

# Sources · developer-experience

Merged from plugin `software-development-devtools` (formerly named developer-experience → `references/developer-experience.md` · sdk-design-patterns → `references/sdk-design-patterns.md` · technical-content → `references/technical-content.md` — no longer separate skills) into `software-development` in v2.0.0, and the original content is all still in `references/`


## reference: technical-content.md

> เดิมชื่อ technical-content (ไม่ใช่ skill แยกแล้ว เนื้อหาอยู่ที่ไฟล์นี้) ใน plugin `software-development-devtools` — รวมเข้า `developer-experience` ใน v2.0.0

**Contents:** 

- [When to use this skill](#when-to-use-this-skill)
- [Audience Mental Model](#audience-mental-model)
- [Content Types](#content-types)
- [Tutorial Structure](#tutorial-structure)
- What you'll build
- What you'll learn
- Prerequisites
- Step 1: Setup (2 min)
- Step 2: First feature (5 min)
- Step 3: Add complexity (5 min)
- Step 4: Deploy (3 min)
- What's next?
- Get the code
- [Writing Tone](#writing-tone)
- [Code in Content](#code-in-content)
- [Conference Talk Anatomy](#conference-talk-anatomy)
- [Video Content (2026)](#video-content-2026)
- [Sample App Standards](#sample-app-standards)
- [Distribution](#distribution)
- [SEO for Tech Content](#seo-for-tech-content)
- [Metrics](#metrics)
- [Things You Don't Do](#things-you-dont-do)
- [Reference](#reference)

# Technical Content for Developers

## When to use this skill

- Writing a developer blog post
- Producing a tutorial or video
- Designing a conference talk
- Building sample apps
- Creating learning paths

## Audience Mental Model

Developers read content with:
- A skeptical eye (they filter out marketing)
- Limited time (they skim first)
- Pattern matching (they look for familiar libraries and patterns)
- A wish to see code first ("show me")
- Respect for honest tradeoffs (no silver bullets)

## Content Types

### Hook (1-3 min)
- Single insight
- Twitter thread
- LinkedIn post
- YouTube short
- Goal: make them curious enough to click

### Tutorial (10-30 min)
- Step-by-step build
- Working result
- Goal: learn by doing

### Deep dive (30-60 min)
- Why something works that way
- Architecture
- Tradeoffs
- Goal: understanding

### Reference (always-available)
- Searchable
- Specific
- Goal: fast lookup

## Tutorial Structure

```markdown
# Build X with Y in 15 minutes

## What you'll build
[Screenshot or live demo link]

## What you'll learn
- Concept A
- Concept B
- Concept C

## Prerequisites
- Node.js 22+ (a supported long-term support (LTS) release — check nodejs.org/en/about/previous-releases; Node 18 reached end of life on 30 Apr 2025)
- Free account at example.com

## Step 1: Setup (2 min)
[Concrete commands]

## Step 2: First feature (5 min)
[Code + explanation]

## Step 3: Add complexity (5 min)
[More code]

## Step 4: Deploy (3 min)
[Production deploy]

## What's next?
- Try [adjacent tutorial]
- Read [deeper concept]
- Join [community]

## Get the code
github.com/example/tutorial-x
```

## Writing Tone

### For developers (technical content)
- Direct, not flowery
- Specific, not generic
- Concrete examples
- Acknowledge tradeoffs
- Cite sources
- First person OK ("I" or "we")
- Avoid marketing fluff

### Examples

Wrong: Marketing tone:
> Our revolutionary platform empowers developers to seamlessly build cutting-edge applications.

Right: Developer tone:
> This API lets you create users in 2-3 lines of code. Here's an example using TypeScript.

## Code in Content

### Sample code rules
- Runnable as-is
- Realistic data
- Imports shown
- Output shown
- Common errors handled

### Inline vs Block

```
Inline: variable names, function names
Block: examples, multi-line code

Brief: <1 line inline
Medium: 5-15 lines block
Long: link to repo or playground
```

### Annotations

```typescript
// Right: Inline comments explain WHY
const cache = new LRU(1000);  // 1000 items based on memory budget

// Right: Numbered for narrative
// 1. Authenticate
const token = await getToken();

// 2. Make request
const response = await fetch(url, {
  headers: { Authorization: `Bearer ${token}` },
});
```

## Conference Talk Anatomy

```
0-1 min: Hook
   "What if I told you..."
   "We deleted 50% of our code by doing X"
   "I'll show you a bug that took 6 months to find"

1-5 min: Context + Problem
   What were we doing?
   What broke?
   Why does this matter?

5-15 min: Demo + Code
   Show working code
   Explain key parts
   Acknowledge what's hidden

15-25 min: How it works
   Architecture
   Tradeoffs
   Alternatives considered

25-28 min: Real-world considerations
   Edge cases
   Scaling
   Where it fails

28-30 min: Q&A
```

## Video Content (2026)

### YouTube short (60 sec)
- Single insight
- Visual demo
- Hook in the first 2 seconds
- End: "follow for more"

### Tutorial video (5-15 min)
- Code-along format
- Show terminal + browser side-by-side
- Pause for "what if" questions
- Link timestamps in description

### Deep dive (30-60 min)
- Live coding
- Prepare off camera (Q&A list)
- Edit out dead time
- Chapters in description

## Sample App Standards

```
Right: README has:
- 1-paragraph "what this is"
- Live demo link
- "Why we built this" (motivation)
- Setup steps (copy-paste)
- Architecture overview
- "How to extend" examples

Right: Code has:
- Type safety where possible
- Production patterns (auth, errors)
- Tests for key functions
- Comments where non-obvious
- Modern best practices
```

## Distribution

### Owned channels
- Blog (your own domain and audience)
- Newsletter (direct connection)
- Discord/Slack community
- YouTube (subscribers)

### Earned channels
- Twitter/X (algorithmic reach)
- LinkedIn (B2B reach)
- Hacker News (engineering audience)
- Reddit (pick the right subreddit)
- Dev.to (cross-post)

### Co-promotion
- Guest posts on partner blogs
- Podcast appearances
- Conference talks
- Co-marketing with adjacent products

## SEO for Tech Content

```
Target keywords:
- Long-tail: "How to X with Y" (specific, high intent: the reader is about to build it)
- Problem-driven: "X error fix" (high intent)
- Tutorial: "Build X in N minutes"

Title format:
- "How to [verb] [noun] with [tech]"
- "Building [thing]: A [framework] tutorial"
- "[Number] [things] you didn't know about [topic]"

Structure:
- H1 has keyword
- TOC for long posts
- Code samples in <code> blocks (Google indexes)
- Internal links to related
```

## Metrics

### Vanity
- Views, likes, shares (look good, say little)

### Better
- Time on page
- Scroll depth
- Comments / questions
- Link clicks to docs/signup

### Best
- Signups from content
- Active developers who came from the content
- Revenue influenced (Pipedrive)

## Things You Don't Do

- Pile up buzzwords ("AI-powered cloud-native")
- Make vague claims without examples
- Show code that leaves parts for the reader to guess
- Write a long intro before the content
- Hide tradeoffs (show only the upside)
- Use outdated examples

## Reference

- [Increment (Stripe's magazine, archive: published Apr 2017 – Nov 2021, increment.com/about)](https://increment.com/)
- [Julia Evans (zines + blog)](https://jvns.ca/)
- [Stack Overflow Blog](https://stackoverflow.blog/)
- [Hacker News Discussion](https://news.ycombinator.com/)
