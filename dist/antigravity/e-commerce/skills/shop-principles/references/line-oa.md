# Principle · LINE Official Account and chatbot work (gaining followers, sending messages, segmenting, handing over to a person)
> A good LINE Official Account (LINE OA) sends customers messages they allowed, about them, at a time that does not annoy. If the bot cannot help, the customer reaches a person at once, and the shop never violates the customer's consent.

## What good work looks like
1. **Ask for marketing consent separately from service, and never pre-tick it (Thailand only)** — The draft guidance on the Personal Data Protection Act (พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล, PDPA) separates marketing consent from the core service. A customer who refuses must not lose the right to buy. Consent and the purpose of the messages must be clear under the PDPA. · Check: the sign-up page or welcome message says plainly that promotions will be sent and lets the customer choose; no box arrives pre-ticked (S1, S2, S3)
2. **Withdrawing consent and unsubscribing must be as easy as joining (Thailand only)** — A data subject has the right under the PDPA to ask the shop to stop using their data for marketing or to delete it. · Check: the customer types one word or taps a menu and stops receiving promotions, and someone checks that the name was really removed from the list (S1, S2, S3)
3. **Keep order-status messages apart from promotional messages** — A status message should only inform, with no marketing mixed in. Follow LINE's current rules (see skill `line-oa`). · Check: order confirmations and tracking numbers carry no coupon or buying invitation (S3, S1, S2)
4. **Send frequency is set by how much it annoys recipients and what each message costs, not by how much the shop wants to sell** — Many online buyers unsubscribe because messages are too frequent, and LINE charges by the number of recipients. See the latest rules and quota in `line-oa` and `line-oa`. · Check: the number of blocks or unsubscribes after each send is recorded, and the same content is not re-sent to people who have not opened it (S4, S5, S6)
5. **Segment recipients by what they did or are interested in, then send to the matching segment** — Mailchimp data says segmented campaigns get more clicks, and interest-based segments see fewer unsubscribes. Content that does not fit is a common reason for unsubscribing. · Check: each send can say which segment it went to and why, instead of sending the same to everyone (S7, S8, S5, S4)

## Common mistakes
- Adding a customer's phone number or LINE to a promotion group without asking, or buying a list → breaks the PDPA consent principle and risks the penalties in the law (S2, S1)
- Sending promotions to everyone every day → more blocks and unsubscribes, and higher sending cost (S4, S5, S6)
- Using order-status messages to slip in ads → risks being restricted or having the channel shut down (S3)

## Use with
skills: `line-oa` · `customer-care` · `pdpa-workflow` · playbook: `line-oa` · `pdpa-setup`

## Sources (checked 2026-11-27)
- S1 · Thailand Releases New Draft PDPA Guidance on Lawful Bases and Marketing, Tilleke & Gibbins (7 Jul 2569 BE, draft only, not yet in force) · https://www.tilleke.com/insights/thailand-releases-new-draft-pdpa-guidance-on-lawful-bases-and-marketing · principles 1, 2, 3, 5
- S2 · E-Commerce Law Part 3: Direct Sales, Consumer Protection and PDPA in Thailand, Mondaq · https://www.mondaq.com/advertising-marketing-branding/1372024/e-commerce-law-direct-sales-and-marketing-act-consumer-protection-act-and-personal-data-act-thailand-part-3-of-a-3-part-series · principles 1, 2, 3 (PDPA penalty up to a 1 million baht fine and 1 year in jail)
- S3 · LINE Official Account compliance guidelines, Infobip · https://infobip.com/docs/line/compliance-guidelines · principles 1, 2, 3
- S4 · Newsletter Frequency, Baymard Institute (Dec 2565 BE, US buyers) · https://baymard.com/research-articles/newsletter-frequency · principles 4, 5 (buyers unsubscribe because of frequency)
- S5 · How many marketing emails is too many, Mailjet · https://www.mailjet.com/blog/email-best-practices/how-many-marketing-emails-is-too-many/ · principles 4, 5 (no single number fits every case)
- S6 · Messaging API pricing, LINE Developers · https://developers.line.biz/en/docs/messaging-api/pricing/ · principle 4
- S7 · Effects of List Segmentation on Email Marketing Stats, Mailchimp (2560 BE data, about 2,000 users) · https://mailchimp.com/resources/effects-of-list-segmentation-on-email-marketing-stats/ · principle 5
- S8 · Use audiences, LINE Developers · https://developers.line.biz/en/docs/messaging-api/using-audience/ · principle 5 (click and open segments need at least 50 people)
