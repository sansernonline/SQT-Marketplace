---
name: api-endpoint
description: Use to design an HTTP API endpoint, ออกแบบ API, สร้าง endpoint, ส่งข้อมูลเข้าระบบ, API รับอะไรคืนอะไร
---

# Design an HTTP endpoint

1. Read the project's existing endpoints and follow their style. A missing fact: `(รอยืนยัน)`.
2. Path: plural noun, lowercase with hyphens, `/v1/orders/{id}`. Read `GET`, create `POST`, change part `PATCH`, delete `DELETE`. An action: `POST /v1/orders/{id}/cancel`.
3. Say who may call it. Check on the server that the record is theirs.
4. Write the request and response as JSON examples. Field names `camelCase`, ids as strings, money as string plus currency, time in UTC ending `Z`.
5. A list always has `limit` (default 20, max 100) and `cursor`, inside `{"data": [], "page": {}}`.
6. Errors, same shape everywhere: `status`, `title`, `requestId`, and `errors` with `field`, `code`, `message`.
   400 broken data · 401 not logged in · 403 not allowed · 404 not found · 409 duplicate · 422 breaks a rule · 500 no internal details
7. A `POST` that pays or sends something outside takes an `Idempotency-Key` header, so a retry does not repeat it.

Example:
```
POST /v1/orders          (login required)
{"items":[{"productId":"15","qty":2}]}
201 {"id":"1042","status":"NEW","createdAt":"2026-09-25T09:42:13Z"}
422 {"status":422,"title":"Invalid data","requestId":"a3f9c1b2",
     "errors":[{"field":"items[0].qty","code":"min_value","message":"must be over 0"}]}
```

Never:
- remove or rename a field that callers already use
- show a stack trace or SQL in an error

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
