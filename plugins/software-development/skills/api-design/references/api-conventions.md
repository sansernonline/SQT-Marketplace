<!-- merged from skill `api-conventions` on 2026-11-27 · description was: Use when adding API endpoints or checking API consistency -->
# Application Programming Interface (API) conventions

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [1 · The conventions document must exist](#1--the-conventions-document-must-exist)
- [2 · Naming URLs](#2--naming-urls)
- [3 · Versioning](#3--versioning)
- [4 · Pagination](#4--pagination)
- [5 · Filtering · sorting · requested fields](#5--filtering--sorting--requested-fields)
- [6 · Data formats](#6--data-formats)
- [7 · Errors](#7--errors)
- [8 · Repeat calls without repeat effects, and edit conflicts](#8--repeat-calls-without-repeat-effects-and-edit-conflicts)
- [9 · Rate limit](#9--rate-limit)
- [10 · Retiring an endpoint](#10--retiring-an-endpoint)
- [11 · Check before releasing a new endpoint](#11--check-before-releasing-a-new-endpoint)
- [12 · Anti-patterns](#12--anti-patterns)

> **The one rule:** decide once, apply to every endpoint.
> An API where every endpoint behaves the same, even if "not quite right in theory", is easier to use
> than an API where each endpoint is correct in its own way, because with the latter the caller must guess again every time.

## When to use this skill

- Starting to design the first API of a project
- Adding an endpoint to an existing API and wanting it to match what is there
- Reviewing an API and feeling that its parts are not alike
- Needing to answer "if we change it this way, will clients break?"

Not for: designing all the endpoints of one feature → command `/api-design` · health check, error envelope, graceful shutdown → `web-service-essentials` · tables and relations → `database-design`

**A template of the conventions document that you can copy and use** → `assets/API-CONVENTIONS.md`

---

## 1 · The conventions document must exist

Put the file `docs/API-CONVENTIONS.md` in place (the template is at `assets/API-CONVENTIONS.md`).
Write every decision made from this page into that file, with the date and a short reason.

---

## 2 · Naming URLs

```
GET    /v1/orders                 list
POST   /v1/orders                 create
GET    /v1/orders/{id}            single item
PATCH  /v1/orders/{id}            partial update
PUT    /v1/orders/{id}            replace the whole item
DELETE /v1/orders/{id}            delete
GET    /v1/orders/{id}/items      child resource
POST   /v1/orders/{id}/cancel     an action that is not CRUD (Create, Read, Update, Delete)
```

| Rule | ✓ | ✗ |
|---|---|---|
| Plural nouns | `/orders` | `/getOrders`, `/order` |
| Lowercase, hyphens | `/purchase-orders` | `/purchaseOrders`, `/purchase_orders` |
| At most 2 levels deep | `/orders/{id}/items` | `/customers/{a}/orders/{b}/items/{c}/logs` |
| Use a verb only when it is truly not CRUD | `POST /orders/{id}/cancel` | `POST /orders/cancelOrder` |

**An action that is not CRUD** (approve, cancel, resend) uses `POST /{resource}/{id}/{action}`.
Do not bend it into a `PATCH` that edits `status`, because a status change usually has more side effects than an ordinary field edit.

**How to use `PATCH`:** pick one style for the whole system. Sending only the changed fields (`merge patch`) is recommended,
and you must define clearly whether `null` means "clear the value" or "leave it alone" (see section 6).

---

## 3 · Versioning

| Method | Pros | Cons |
|---|---|---|
| **In the path** `/v1/orders` | Obvious, easy to test, easy to cache | The URL changes when the version goes up |
| In a header `Accept: application/vnd.acme.v1+json` | The URL stays fixed | Invisible when debugging, often forgotten |

> **Choose the path** unless there is a specific reason — everyone can see the version from a single line in the log.

**Which changes break callers:**

| Change | Breaks? |
|---|:--:|
| Add a new endpoint | No |
| Add an **optional** field to a request | No |
| Add a field to a response | No* |
| Add a new enum value | **Breaks** — a client whose `switch` covers every value will meet an unknown one |
| Remove/rename a field | **Breaks** |
| Change a data type (`"12"` → `12`) | **Breaks** |
| Make a formerly optional field required | **Breaks** |
| Change the HTTP status returned in an existing case | **Breaks** |
| Make a validation rule stricter | **Breaks** |

\* Only when callers were told from the start to "skip fields you do not recognize".
This must be written in `API-CONVENTIONS.md`, not left to hope.

**Raise the major version only when truly needed**, because every version still open is another body of code to maintain.

---

## 4 · Pagination

**Every endpoint that returns a list must have pagination from day one**, with no exceptions.
A list that "only has a few items" will have 10,000 in 2 years.

| Method | Use when | Limits |
|---|---|---|
| **cursor** `?limit=50&cursor=eyJ...` | Default · lots of data · data is added while the user is browsing | Cannot jump to page 7 |
| offset `?limit=50&offset=100` | Page numbers must be clickable · little data | Slower the deeper the page · if a row is inserted while browsing, data repeats or goes missing |

```jsonc
// GET /v1/orders?limit=2 → 200
{
  "data": [ { "id": "1042" }, { "id": "1041" } ],
  "page": {
    "limit": 2,
    "nextCursor": "eyJpZCI6MTA0MX0",   // null when there is no more
    "hasMore": true
  }
}
```

- Always wrap the list in `data`, because a bare array leaves no room to add page information later.
- `limit` has a default and a **ceiling enforced on the server** (for example default 20, maximum 100).
- `totalCount` is expensive to count, so make it optional with `?includeTotal=true`. Do not count every time.
- **The cursor must be opaque** (callers must never decode or build one themselves).

---

## 5 · Filtering · sorting · requested fields

```
GET /v1/orders?status=confirmed&createdAt[gte]=2026-01-01&sort=-createdAt&fields=id,orderNo,total
```

| Topic | Convention |
|---|---|
| Filter by equal value | `?status=confirmed` |
| Several values | `?status=confirmed,shipped` |
| Range | `?createdAt[gte]=...&createdAt[lt]=...` |
| Sort | `?sort=-createdAt,orderNo` — `-` means descending |
| Text search | `?q=สมชาย` kept separate from filtering |
| Select fields | `?fields=id,orderNo` |

- **Accept only the fields you have defined.** If any field name is accepted, you get security holes and queries with no index.
- For an unknown parameter, answering `400` is better than skipping it silently. Otherwise a caller who mistypes gets wrong data without knowing.

---

## 6 · Data formats

| Data | Format | Example |
|---|---|---|
| Field names | `camelCase` across the system | `createdAt` |
| Time | RFC 3339 · UTC · ends with `Z` | `"2026-09-25T09:42:13.482Z"` |
| Date only | `YYYY-MM-DD` | `"2026-09-25"` |
| Money | the number as a **string** + a separate currency | `{ "amount": "1250.00", "currency": "THB" }` |
| identifier | **always a string** | `"1042"` not `1042` |
| enum | `SCREAMING_SNAKE` or `lower_snake`, pick one style | `"CONFIRMED"` |
| Duration | seconds as a number, named so the unit is clear | `"timeoutSeconds": 30` |
| Country / currency / language | ISO 3166 · ISO 4217 · BCP 47 | `"TH"` · `"THB"` · `"th-TH"` |

> **A numeric id in JSON is a time bomb** — JavaScript stores integers safely up to 9,007,199,254,740,991.
> A `bigint` above that is silently rounded at `JSON.parse`, and changing it to a string later is a breaking change.
>
> **Money as a float in JSON** — `1250.10` passed through 2 programming languages may become `1250.0999999999999`.

**`null` and "no field" must mean different things:**

- In a response, a field that exists but has no value is sent as `null`, not dropped, so callers do not have to check 2 cases.
- In a `PATCH`, sending `{"note": null}` means clear the value, and leaving out the `note` key entirely means leave it alone.

**An empty array is `[]`, not `null`**, so callers can loop over it directly.

---

## 7 · Errors

The error format (RFC 9457 · `requestId` · an `errors` array of `{field, code, message}`) and examples live in one place, `web-service-essentials` `references/error-format.md` section 2. Follow that.
What still needs agreement is the **field-level error**:

- **`code` is for programs, `message` is for people.** Never make callers write conditions against the message text.
- Point to the field location with the full path, including array indexes.
- **Return the errors for all fields at once**, not one at a time, so users do not have to submit 5 times.
- If several languages are supported, choose Thai or English text from `Accept-Language`.

**Pick the status to match** the table in `web-service-essentials` `references/error-format.md` section 2. One addition for this skill: return `404` also when you do not want to reveal that the thing exists.

---

## 8 · Repeat calls without repeat effects, and edit conflicts

### idempotency key (a request code — sending it again does not do the work again)

**Required on every `POST` that has a financial effect or sends something out to the outside world.**

```
POST /v1/payments
Idempotency-Key: 7f3c1e10-...        ← created by the caller, kept for use when retrying
```

- The server stores the key together with the result for at least 24 hours.
- Same key with the same body: return the earlier result and do not repeat the work.
- Same key with a **different** body: answer `422` and do not do new work.
- A network drop while waiting for the answer is normal, not a special case, so callers always retry.

### Edit conflicts (optimistic concurrency)

```
GET   /v1/orders/1042        → 200  ETag: "v7"
PATCH /v1/orders/1042        If-Match: "v7"
                             → 200 normally · 412 if someone edited it first
```

Without this, whoever saves second overwrites the first person's work and nobody knows.

---

## 9 · Rate limit

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 997
X-RateLimit-Reset: 1758790000
Retry-After: 42                ← must always accompany a 429
```

If a `429` has no `Retry-After`, the caller must guess, and most guess "try again at once".

---

## 10 · Retiring an endpoint

1. Announce in advance, and say what to use instead.
2. Send these headers in every response of that endpoint:
   ```
   Deprecation: @1790812800
   Sunset: Wed, 31 Dec 2026 23:59:59 GMT
   Link: <https://docs.acme.co/v2/orders>; rel="successor-version"
   ```
   `Deprecation` follows the Request for Comments (RFC) 9745 standard (Mar 2025). It must be a date in the form `@<unix seconds>` (this example is 1 Oct 2026 00:00 UTC), not `true`. Checked 22 Oct 2026 (B.E. 2569).
3. **Check the logs for who still calls it**, then contact them directly. Do not wait for them to go quiet on their own.
4. Close it only after the announced date, not before.

A fitting period: for an internal API, 1 release cycle. For an API used by outsiders, at least 6 months.

---

## 11 · Check before releasing a new endpoint

Go through every item against the endpoint you added. Fail one and it is not merged yet.

- [ ] The URL is a plural noun per section 2 · sits under a version per section 3 · has no `GET` that changes data
- [ ] Every list has pagination and a page-size ceiling (section 4) · filter and sort use the same parameter names as existing endpoints (section 5)
- [ ] Dates · ids · money are in the formats of section 6 · the response is not a raw database entity
- [ ] Every error follows `web-service-essentials` `references/error-format.md` section 2 and has a fixed `code` (section 7) · a request that creates or pays accepts an idempotency key · an edit accepts `If-Match` (section 8)
- [ ] Auth and rate limit are stated (section 9) · it is in OpenAPI, and the cURL examples in the docs really run
- [ ] There is a contract test or an endpoint-level test with at least 1 success case and 1 error case — check the response against OpenAPI in CI · Pact when the caller is on another team · `oasdiff breaking` on every PR: [`contract-testing.md`](contract-testing.md)

## 12 · Anti-patterns

- **`200 OK` with `{"success": false}`** — monitors and logs will not see that it failed.
- **Verbs in the URL** — `/createOrder`, `/getOrderById`
- **A list with no pagination** — one day it will return 50,000 rows at once.
- **A different date format on each endpoint** — for example `"25/09/2026"`, where nobody knows whether day or month comes first.
- **Sending a database entity out as is** — every time a column is added, the API changes by accident, and internal data may leak.
- **Mixed field names** such as `created_at` and `updatedAt` in one response.
- **A `GET` that changes data** — a web page prefetcher will fire it by itself with nobody clicking.
- **Error messages that keep changing** with no fixed `code`.
- **No documentation** — an OpenAPI generated from the real code is better than hand-written docs that do not match.
