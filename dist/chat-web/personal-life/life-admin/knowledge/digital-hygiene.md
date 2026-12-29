# skill: digital-hygiene

Use when an account is hacked, or for family 2FA and passwords

# Digital Hygiene

Protect the few accounts that can unlock all the others, and keep one copy of the photos that would hurt to lose.

This is general guidance, not a security audit. If money has already left an account, call the bank and 1441 first and read this afterwards.

First-hour steps after a scam: `superuser:thai-law-basics` part `scam-response`.

## Workflow (first setup: about 2 hours per adult; yearly check: 30 minutes)

1. **List the accounts** for each family member in `digital-hygiene.md`: email, bank apps, LINE, Apple ID or Google account, social media, and government apps (ทางรัฐ, เป๋าตัง). Record **which phone number and which email** each account recovers to
2. **Password manager**: pick one with the criteria below, then move passwords in, starting with the top of the priority list
3. **Two-factor authentication (2FA)**: turn it on in the priority order below. Use passkeys where they are offered
4. **Recovery codes**: generate them, print them, and store them using the storage rules below
5. **LINE**: set the PIN and two-factor authentication now, before the phone is lost. See [references/line-and-phone.md](references/line-and-phone.md)
6. **Photo backup 3-2-1**: set it up per phone. See the table below
7. **Scam briefing for parents and grandparents**: go through the scam patterns together in person, 10 minutes. The patterns are in [references/scams-and-takeover.md](references/scams-and-takeover.md)
8. **Write the first-hour card** (in the same reference) and stick it somewhere everyone can find it
9. Every year: run the yearly checklist at the end of this file

## Choosing a password manager

| Criterion | What good looks like |
|---|---|
| Family sharing | A shared vault for the Wi-Fi, streaming and utility logins, plus a private vault per person |
| Works on every device the family uses | iPhone, Android, Windows and Mac, with browser autofill |
| Emergency access | A trusted person can request access after a waiting period, for when someone is in hospital or dies |
| Passkey support | Can store and sync passkeys |
| Security record | An independent audit is published. The breach history and how it was handled are public |
| Export | Can export everything, so you are not locked in |
| Older relatives can use it | If grandma will not use it, the built-in Apple Passwords or Google Password Manager is better than nothing |

Rule: one manager per family, chosen by whoever will support everyone else.

## 2FA — order of priority

| Rank | Account | Why first | Best method |
|---:|---|---|---|
| 1 | **Main email** (Gmail, Outlook, iCloud) | Every other password is reset through it | Passkey or authenticator app. Avoid SMS where possible |
| 2 | **Bank and wallet apps** | Direct access to money | The bank app's own device binding and PIN. Never share a one-time password (OTP) |
| 3 | **LINE** | Family chats, LINE Pay, and impersonation of you to borrow money | PIN + two-factor authentication + email registered |
| 4 | **Apple ID / Google account** | Controls the phone, backups and Find My | Passkey + a trusted second device |
| 5 | **Social media** (Facebook, Instagram, TikTok) | Used to impersonate you and scam your friends | Authenticator app + recovery codes |
| 6 | Shopping and everything else | Saved cards | 2FA where offered |

- **Passkeys**: turn them on for email, Apple and Google accounts first. A passkey cannot be typed into a fake website, which defeats most phishing
- **SMS OTP is the weakest method** because of SIM swap. Keep it only where nothing else is offered

## Recovery codes — storage rules

- Print them on paper. Store one copy at home in the document folder (see `family-legal`) and one with a trusted relative in a sealed envelope
- Not as a photo in the camera roll, and not in the same password manager the codes recover
- Write on the envelope which account they are for and the date they were generated. Old codes stop working when new ones are generated

## Photo backup — 3-2-1

3 copies, on 2 different kinds of storage, with 1 copy away from home.

| Copy | Option A (iPhone family) | Option B (Android family) |
|---|---|---|
| 1. The phone | Original | Original |
| 2. Cloud | iCloud Photos (5 GB free (รอยืนยัน); paid tiers above) | Google Photos (15 GB free, shared with Gmail and Drive (รอยืนยัน)) |
| 3. Offline | An external drive. Copy every quarter on a computer, and keep the drive at a relative's house | Same |

- Check that the cloud copy is actually running: open the photos website on a computer and find last week's photo
- A cloud copy is not a backup against deleting a photo by mistake, because a deletion syncs. The offline copy is the protection

## Yearly checklist (copy into `digital-hygiene.md`)

- [ ] Each person: the recovery phone and email on email, Apple and Google accounts are still current
- [ ] The password manager's weak or reused password report is reviewed, and the top 10 are fixed
- [ ] Recovery codes are regenerated if any were used. The envelopes are updated
- [ ] `*179*<ID number>#` on each phone: the SIM is registered to its user's own ID card
- [ ] LINE: PIN known, email registered, two-factor authentication on. Old logged-in devices removed
- [ ] Logged-in devices removed in Google, Apple and Facebook (old phones, sold laptops)
- [ ] The offline photo drive is updated and actually opens
- [ ] The scam briefing is repeated with parents. Add any new pattern from the news
- [ ] Emergency access in the password manager is still set to the right person
- [ ] The first-hour card is still on the fridge, with its numbers checked

## References

- [`references/worked-example.md`](references/worked-example.md) — open for a model setup of one family
- [`references/digital-legacy.md`](references/digital-legacy.md) — open to let the family reach accounts after a death (Apple Legacy Contact, Google Inactive Account Manager, Facebook)


## reference: digital-legacy.md

# Digital legacy — let the family reach key accounts after a death

Use when the user wants the family to get photos, files or messages if they die or can no longer use their accounts, or when someone has died and the family is locked out. Set it up once per adult, about 30 minutes, and check it in the yearly checklist.

This is general guidance. It does not replace a will: `family-legal/references/estate-and-will.md`.

## Step 1 — Apple: Legacy Contact

From Apple Support, opened 2026-11-29:

- A Legacy Contact can reach data in the Apple Account after the owner's death: photos, messages, notes, files, device backups and more.
- They **cannot** reach purchased movies, music, books or subscriptions, or the iCloud Keychain (payment details, passwords, passkeys).
- Needs iOS 15.2, iPadOS 15.2 or macOS Monterey 12.1 or later, and two-factor authentication on the account. The contact needs no Apple device or account.
- The owner can add more than one. Any one of them can decide alone, including deleting the data for good.
- The contact must be over 13 to request access (age varies by country).

**Set up on iPhone or iPad:** Settings → [your name] → Sign-In & Security → Legacy Contact → Add Legacy Contact. Choose a family member or someone from Contacts. Then share the **access key** by iMessage, or print it.

**Set up on Mac:** Apple menu → System Settings → [your name] → Sign-In & Security → Legacy Contact → Add Legacy Contact.

**After a death, the contact needs both:** the access key and the death certificate (มรณบัตร). Print one copy of the key and keep it with the will and estate papers.

## Step 2 — Google: Inactive Account Manager

From Google Account Help, opened 2026-11-29:

- The owner chooses how long the account must be inactive before the plan runs. Google judges activity from sign-ins, My Activity, Gmail use and Android check-ins.
- Up to **10 people** can be chosen. Each can get all data or only some types, or only a notice email the owner wrote.
- Each trusted contact gives a mobile phone number. Google uses it to check that only that person downloads the data.
- Contacts hear nothing at setup. They are told only when the waiting time has passed.
- Without a plan, Google may delete an account inactive for at least 2 years. Family can still ask Google to close a deceased person's account, and in some cases get content, through Google's deceased-user request.

**Set up:** open the Inactive Account Manager page from the Google Account (myaccount.google.com → Data & privacy → Make a plan for your digital legacy (รอยืนยัน · agent: menu label in Thai)). Pick the waiting time, the contacts and the data, and an optional auto-reply.

## Step 3 — Facebook: legacy contact and memorialisation

Facebook's help pages could not be opened on 2026-11-29 (the site refused the request). Everything in this step is `(รอยืนยัน · agent: open facebook.com/help on legacy contact and memorialized accounts)`:

- The owner can pick a legacy contact who looks after a memorialised profile, or ask for the account to be deleted after death.
- A family member can ask Facebook to memorialise the account, with proof of death.

Tell the user to open Settings → Accounts Center in the app and look for memorialisation or legacy contact, and to follow the screen.

## Step 4 — password manager emergency access

If the family uses a password manager (`digital-hygiene` main file), turn on its emergency access for 1 trusted person, with a waiting period. The steps differ per product: follow its own help page.

## Step 5 — write it down for the estate file

Add one line per account to `family-legal/references/estate-checklist.md`, without any password or code:

| Account | Tool set up | Who is the contact | Where the access key is kept | Checked |
|---|---|---|---|---|
| Apple | Legacy Contact | name | sealed envelope with the will | YYYY-MM-DD |

- Never write a password, PIN, recovery code or one-time password into the estate file.
- The access key goes in the same sealed place as the recovery codes, not in the camera roll.

## Yearly check (add to the yearly checklist)

- [ ] The Legacy Contact and Inactive Account Manager contacts are still the right people, and their phone numbers still work.
- [ ] The printed Apple access key is still where the estate file says.

## Sources

- [Apple Support: How to add a Legacy Contact for your Apple Account](https://support.apple.com/en-us/102631) · viewed 2026-11-29
- [Google Account Help: About Inactive Account Manager](https://support.google.com/accounts/answer/3036546?hl=en) · viewed 2026-11-29
- Facebook Help Center · not opened on 2026-11-29, request refused


## reference: line-and-phone.md

# LINE and the phone number

## Before anything goes wrong

1. In LINE, open Settings → **Account** and register an **email** and a **password**. Without them, a lost phone can mean a lost account
2. Turn on **two-factor authentication**, also under Settings → Account (LINE Thailand recommends it)
3. Set a **PIN** for account transfer and write it in the password manager
4. **Chat backup**: iPhone backs up to iCloud Drive, Android to Google Drive. Turn on automatic backup
5. **Login permission**: turn off "Allow login" on PC and iPad if you do not use LINE there

## Moving LINE to a new phone

- **Easy Transfer QR code**: on the new phone, choose Log in → Log in with QR code. On the old phone, open Settings → Easy transfer QR code and scan
- Easy Transfer moves the **last 14 days** of chats, including across iPhone ↔ Android
- Older history comes back only from the **backup on the same platform** (iCloud ↔ iPhone, Google Drive ↔ Android). Back up on the old phone just before moving
- Keep the old phone until you have confirmed everything works on the new one

Last checked 2026-10-06 · Sources: https://help.line.me/line/smartphone/categoryId/20007834?lang=th · https://www.sanook.com/hitech/1625046/

## The phone number itself (SIM-swap defence)

| Action | How | Note |
|---|---|---|
| Check that the SIM in this phone is registered to your own ID card | Dial `*179*<13-digit ID>#` and call | Free on all networks. A "does not match" reply = go to the operator shop with your ID card. Listing **all** numbers in your name may need the operator shop (รอยืนยัน) |
| Block incoming international calls | Dial `*138*1#` and call. To undo: `*138*2#` | Works on AIS, dtac and True. Relatives abroad will not get through either |
| Ask the operator to require ID in person for SIM replacement | Visit a shop | Policy varies by operator (รอยืนยัน) |

Last checked 2026-10-06 · Sources: https://www.thaipbs.or.th/news/content/340403 · https://droidsans.com/block-inter-calling-gang-callcenter/

**Sign of a SIM swap**: the phone suddenly shows "No service" or "SOS only" while others around you have signal, followed by one-time password (OTP) or password-reset emails. Treat it as the first hour of a takeover (see [scams-and-takeover.md](scams-and-takeover.md)).


## reference: scams-and-takeover.md

# Thai scam patterns and the first hour after a takeover

## Scam patterns to brief the family on

| Pattern | What it sounds like | The tell |
|---|---|---|
| Call from **+697 / +698**, or +66 over the internet | "This is the police / Department of Special Investigation (DSI) / Kerry / the Revenue Department / your bank" | Police have warned not to answer these numbers at all. They are calls from abroad shown as if local |
| แก๊งคอลเซ็นเตอร์: "your parcel contains drugs", "your account is linked to money laundering" | Moves to a LINE video call with a "police officer" in uniform, asks you to transfer money "for checking" | **No Thai authority asks you to move money to check it**, and none works through LINE video |
| Fake loan / refund / electricity-bill SMS with a link | "Click to receive your refund" | Agencies do not send links by SMS. The link installs an app that takes over the phone |
| Remote-control app (screen-sharing Android app file, APK) | "Install this app to update your details" | Installing anything at a caller's request = hang up |
| A friend's hacked LINE or Facebook asking to borrow money | "Can you transfer ฿5,000 urgently? I'll return it tonight" | Call the friend on a phone number you already have before sending anything |
| Investment / job / "like and earn" groups | Small payouts first, then bigger deposits | See `scam-check` in `trading-finance` (if installed) |

Last checked 2026-10-06 · Sources: https://thailand.prd.go.th/en/content/category/detail/id/2078/iid/327803 · https://www.thebangkokinsight.com/news/the-bangkok-insight-th/899307/

**Family rule**: if a call asks for money, a one-time password (OTP), or an app install, hang up, then call back on a number you already know.

## The first hour after an account takeover or a scam transfer

Write this on a card and stick it on the fridge. Fill in the blanks now.

| Minute | Do this | Number |
|---|---|---|
| 0–5 | A caller or a link made you install an app? Turn off Wi-Fi and mobile data, uninstall it now, and use another phone for the calls below | — |
| 0–10 | **Money left the account?** Call the bank's 24-hour line and ask to freeze the account or card | Bank hotline: ______ (from the back of the card) |
| 0–15 | Call **1441**, the **AOC** (Anti Online Scam Operation Center). It runs 24 hours and can request a freeze on the receiving (mule) account. Be ready with transfer slips, the time, the amount and the destination account | **1441** |
| 10–30 | From a **different, safe device**: change the email password first, then sign out all sessions. Then do the same for the bank, Apple or Google, and LINE | — |
| 15–30 | If it was a SIM swap: call or visit the mobile operator to block the SIM. Bring your ID card | Operator: ______ |
| 30–45 | Tell family and friends on another channel: "my LINE or Facebook was hacked, do not send money" | — |
| 45–60 | Save evidence: screenshots, call logs, slips, URLs. File a police report at www.thaipoliceonline.go.th **within 72 hours** of the bank's hold, or the hold lapses (พ.ร.ก.มาตรการป้องกันและปราบปรามอาชญากรรมทางเทคโนโลยี พ.ศ. 2566 มาตรา 7) | — |
| Next day | Check the password manager for any reused password and change it. If a remote app had been installed, back up the photos and factory-reset the phone | — |

Last checked 2026-10-06 · Sources: https://www.prachachat.net/hilight-prachachat/news-1695153 (1441 AOC, 24 hours, account freeze)


## reference: worked-example.md

# Worked example · digital-hygiene (the Somchai family)

- Dad: Gmail with SMS 2FA → switched to a passkey + authenticator app. Recovery codes printed and put in the document folder
- Mum: LINE had no email registered and no PIN → set both, and turned on two-factor authentication
- Grandma: receives +697 calls → dialled `*138*1#` to block incoming international calls (she has no family abroad). Taught the rule "police never call on LINE"
- Photos: 2 iPhones on a 200 GB iCloud family plan, plus a quarterly copy to a 1 TB drive kept at an aunt's house
- Time taken: one Saturday afternoon
