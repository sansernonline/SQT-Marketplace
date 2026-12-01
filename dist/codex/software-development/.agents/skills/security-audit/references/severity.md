# Severity levels and what is not a finding

Moved from sections 5 and 6 of SKILL.md: open when you rate a confirmed item or decide whether something is only hardening advice.

## 5 · Severity levels (confirmed only)

The level must not exceed what has been proven. If you cannot state the concrete damage, the level is lower than it feels.

| Level | Anchor | Examples in our customers' work |
|---|---|---|
| `critical` | Someone not logged in can run code on the server · read or edit the whole database · take over any account | SQL injection on a public search page · a password-reset endpoint whose token is not bound to the account |
| `high` | A control the system advertises fails completely, and the effect lands on other people or real money | One customer can open every other customer's orders · a payment webhook can be forged and the system ships goods · stored XSS that runs on the admin page |
| `medium` | Really crosses a boundary, but with limited reach, or needs a condition that rarely occurs | A staff member at one branch can view another branch's sales but cannot edit · you must already know a long random id before you can open it |
| `low` | Exposes internal information that is not secret, or takes a lot of effort for little gain | An error page shows the framework version · you can tell whether an email exists in the system |
| `info` | Confirmed but with very little impact, worth only as a piece of a larger item | A log contains an internal server path |

What separates `high` from `medium`: whether the proven effect breaks the control entirely in work that has real effect, or only weakens it. When another person's personal data leaks across customers (ID card number · phone number · address), always apply the `pdpa` label, and propose the level for `legal-compliance-officer` to review `(รอยืนยัน)` (awaiting confirmation).

## 6 · Not a finding

- A header that should exist but does not (CSP · HSTS) in a system that does not serve HTML or has no secrets to steal → hardening
- A cookie without `HttpOnly`: first check whether the cookie holds a secret and whether JavaScript must read it by design
- A crash from odd input: do not inflate it to "can run code" · a user harming their own data is not a privilege bypass
- Defense-in-depth advice with no path to harm · guessed proxy or cloud behavior · an old library version that nothing can call
- "Other similar systems do this too" may be used to compare levels, but it is not a reason to drop a finding

These go under "คำแนะนำ hardening" (hardening advice) in the report, but they carry no level, are not counted in the total, and do not block delivery.

