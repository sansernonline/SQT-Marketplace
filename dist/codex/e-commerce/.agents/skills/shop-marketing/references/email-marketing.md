# Email marketing (EDM) — consent first, then a message that survives dark mode

Use when a seller or SQT wants to send promotional email (Electronic Direct Mail, EDM), build a newsletter list or fix a promotional email that looks broken or lands in spam.

> **One rule:** send only to people who agreed to hear from the shop, give every email a working way to stop, and stop within the day. Email is a smaller channel than LINE for a Thai retail shop; use it for business customers, export buyers and a website list, and use `line-oa` for the rest.

## 1 · Who may receive it

| Rule | What it asks | Status and source |
|---|---|---|
| Personal Data Protection Act (PDPA) | Marketing email needs a recorded consent: separate tick, not pre-ticked, one per purpose, version and timestamp stored; withdrawal as easy as giving it | ใช้แล้ว · [`pdpa-workflow`](../../pdpa-workflow/SKILL.md) section 2 and 3B (ม.19) |
| Computer Crime Act section 11 (as amended 2017) | Commercial electronic messages need the recipient's consent unless an exemption applies; each message explains how to opt out; stop on request; messages after a second written request are an offence; maximum fine THB 200,000 per email | ใช้แล้ว · Tilleke & Gibbins article dated 2018-01-08, viewed 2026-12-09 · old secondary source, (รอยืนยัน) the current text on the Royal Gazette or ratchakitcha site; ลองเปิดทั้งจาก cloud และ built-in browser https://ratchakitcha.soc.go.th 2026-12-09 ไม่ได้: ติด bot check |
| Marketplace buyers | Their contact data belongs to the platform; do not email them off-platform | ใช้แล้ว (platform rules) · `sales-copy` `win-back-customers.md` |

- No consent record → do not send; ask the owner. A bought or scraped list is not a consent record.
- Keep the consent list in one place and apply every unsubscribe the same day. Thai law text says stop "immediately if possible" and Gmail expects 48 hours at most, so use the stricter: same day.
- For consent forms, privacy notices and withdrawal wording, open `pdpa-workflow`; this file does not repeat them.

## 2 · Sending requirements (Gmail and Yahoo bulk senders)

Google's sender guidelines page (viewed 2026-12-09), status ใช้แล้ว:

- A sender that has sent close to 5,000 messages in 24 hours to personal Gmail accounts is a bulk sender for good. Under that number the practices below are still the safe habit.
- Authenticate with both SPF and DKIM, and publish a DMARC record (at least `p=none`); the From domain must align with SPF or DKIM.
- Promotional mail needs one-click unsubscribe (List-Unsubscribe header per RFC 8058, one HTTPS URL); a mailto or a plain link alone does not meet it.
- Keep the user-reported spam rate under 0.1% and never reach 0.3%.
- Use a real email service provider that sets these up; do not send a campaign from a personal mailbox.

## 3 · Build for dark mode

Rules from Litmus (page updated 2026-03-20, viewed 2026-12-09), status ใช้แล้ว as practice:

- Clients differ: some do not change colours (Apple Mail, Gmail desktop), some invert only light backgrounds (Outlook.com, Gmail app on Android), some invert everything (Gmail app on iOS, Outlook 2021 on Windows). Test in several.
- A logo with dark text on a transparent PNG disappears when inverted: add a thin light outline or stroke, or give it a background shape.
- Add `<meta name="color-scheme" content="light dark">` and swap a dark and a light logo with `@media (prefers-color-scheme: dark)`; Outlook app on Android needs the `[data-ogsc]` prefix.
- Avoid pure #FFFFFF on #000000; use off-white and off-black, bold thin fonts, and check contrast to WCAG AA.
- Write alt text for every image, since many readers have images off. Prefer APNG to GIF for animation.

For logo and banner design itself use `graphic-design` (if installed).

## 4 · Message and report

1. One goal per email, one clear button, the shop's real name and address, and the unsubscribe link visible.
2. Claims and promotion wording pass [`claims-and-disclosure.md`](claims-and-disclosure.md); the offer passes the check in [`promotions.md`](promotions.md).
3. The owner approves the final text and the list before sending; send a test to 2 or more real inboxes (light and dark).
4. Report per send: sent · delivered · opened · clicked · orders · unsubscribes · complaints, in [`marketing-report.md`](marketing-report.md). Open rates are unreliable where mail apps preload images: Apple Mail's Protect Mail Activity downloads remote content in the background by default, whether or not the person engages with the email ([Apple, Mail Privacy Protection](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/), viewed 2026-12-09; ใช้แล้ว). Judge on clicks and orders.

General information, not legal advice. Last checked 2026-12-09 · Sources: [`sources-b.md`](sources-b.md) (email-marketing)
