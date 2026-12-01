# An app's privacy notice page

Open this when an app or website needs its privacy notice (ประกาศความเป็นส่วนตัว), or before a store submission asks for a privacy policy URL. This file covers the software side: the page, where it appears, store forms and versions. The company's paperwork (consent form, ROPA, DSR replies) belongs to skill `e-commerce:pdpa-workflow`; its "Privacy notice and consent" step lists the same topics for a shop.

- Contents: [1 What the notice must say](#1--what-the-notice-must-say-section-23) · [2 Notice is not consent](#2--notice-is-not-consent) · [3 App store duties](#3--app-store-duties) · [4 Where the app shows it](#4--where-the-app-shows-it) · [5 Versions and changes](#5--versions-and-telling-users-about-changes) · [6 Heading skeleton](#6--heading-skeleton) · [Sources](#sources)

> Not legal advice. Get a lawyer to review the final text before launch when the app handles sensitive data (section 26), children's data (section 20), health · finance · telecom data, or sends data abroad (section 28).

Section numbers below come from the unofficial English translation of the Personal Data Protection Act B.E. 2562 (2019) on the PDPC site (source S1, checked 2026-12-02). The Thai text in the Royal Gazette (S2) is the binding one; its site refused automated download on 2026-12-02, so the Thai wording was `(ยังไม่ได้ตรวจ)`.

## 1 · What the notice must say (section 23)

Tell the data subject **before or at the time of collection**, unless they already know (section 23, S1):

| Item | Section 23 | What to write in an app |
|---|---|---|
| Purposes, including the purposes that use a basis other than consent (section 24) | (1) | One line per purpose, each with its legal basis (contract · legal obligation · legitimate interest · consent) |
| When the data is needed by law or contract, and what happens if the user does not give it | (2) | "Without a phone number we cannot send the delivery SMS" |
| What data is collected, and how long it is kept (or the expected period if no exact one) | (3) | A table by data type, matching the inventory and retention rules in steps 1 and 6 of `SKILL.md` |
| Categories of people or companies the data may be disclosed to | (4) | Hosting · analytics · ads · payment · crash reports · couriers · authorities. Name the SDKs the app ships |
| The controller's identity, address and contact channel, plus the representative or Data Protection Officer (DPO) if there is one | (5) | Legal company name, address, a privacy email that someone reads |
| The data subject's rights | (6) | Withdraw consent (19 para 5) · access (30) · portability (31) · object (32) · erasure (33) · restriction (34) · rectification (36) · complain to the regulator (73), each with how to do it in the app |

Related duties (S1, checked 2026-12-02):

- A **new purpose** not in the earlier notice needs a new notice and consent before use, unless the Act or another law allows it (section 21).
- Data collected **from another source** (a partner, a public profile): notify the person without delay and within 30 days, and section 23 applies to that notice (section 25).
- Apple and Google also ask the policy to cover how data is kept safe, the retention and deletion policy, and how to withdraw consent or ask for deletion (section 3 below). Write these into the same page so one page passes both stores and the Act.

## 2 · Notice is not consent

| | Notice (section 23) | Consent (section 19) |
|---|---|---|
| Needed for | Every collection, whatever the legal basis | Only purposes with no other basis (step 2 of `SKILL.md`) |
| User action | None. Showing it is enough | A clear, separate action for each purpose |
| Form | A page the user can read at any time | Separate from other text, plain language, not a condition of the service when not needed for it (section 19 para 3–4) |
| Withdrawal | Not applicable | As easy as giving it (section 19 para 5) |
| Proof to keep | Which notice version was live when the data was collected | The consent row in the `consent` table (step 3 of `SKILL.md`) |

What follows in the app:

- Never put one "I have read and accept the privacy policy" checkbox in place of consent. It mixes notice with consent and asks nothing purpose by purpose.
- A consent screen links to the notice; the notice links to the screen where consent can be withdrawn.
- If every purpose uses contract or legal obligation, the app shows the notice and asks no consent at all.

## 3 · App store duties

| Store | Duty | Source |
|---|---|---|
| Apple App Store | Every app links its privacy policy in the App Store Connect metadata **and** inside the app, easy to reach. The policy names what data is collected, how, all uses, confirms third parties (analytics, ads, SDKs) protect data equally, and explains retention, deletion and how to withdraw consent or ask for deletion | Guideline 5.1.1(i), S3 |
| Apple App Store | Apps that let users create an account must also let them delete it inside the app | Guideline 5.1.1(v), S3 |
| Apple App Store | Privacy details ("privacy labels") filled in App Store Connect, covering data your third-party SDKs collect. Required for new apps and updates. Can be changed any time without a new app build | S4 |
| Google Play | **Every** app needs a privacy policy, even one that touches no personal data: a link in the Play Console field **and** a link or text inside the app. Public, active, not geofenced, not a PDF, not editable. Names the developer or the app, a privacy contact, data collected and shared, secure handling, retention and deletion | User Data policy, S5 |
| Google Play | Every published app (including closed and open testing tracks) completes the Data safety form, including data collected by third-party SDKs, and keeps it accurate; update it when data practices change | S6 |
| Google Play | Account deletion link in the Data safety form for apps with accounts | `(ยังไม่ได้ตรวจ)` |

Check before submitting:

- The store label, the Data safety form and the notice page say the same thing. Derive all three from the inventory in step 1 of `SKILL.md`, not from memory.
- List every SDK in the build (`./gradlew :app:dependencies` · `Podfile.lock` · `package.json`) and check each vendor's own data disclosure.
- Device-only apps still need a policy for Google Play; see [device-only-apps.md](device-only-apps.md).

## 4 · Where the app shows it

| Place | What to show |
|---|---|
| Website | One public page per language, for example `/privacy` and `/th/privacy`, linked in the footer. This is the URL you give both stores |
| Install and onboarding | Before the first screen that collects data (sign-up, location, contacts): a short summary of what and why, plus a link to the full page. Ask consent here only for consent-based purposes, on a separate screen |
| At the point of collection | A one-line notice next to the field or before the system permission prompt, saying why ("We use your location to find the nearest branch") |
| Settings | "Privacy notice" link · privacy choices (consent toggles) · download my data · delete account |
| Sign-up form on the web | Link next to the submit button, not hidden behind it |

Load the page from the web URL inside the app (in-app browser), so one text serves both and an update needs no app release. Cache the last copy for offline reading.

## 5 · Versions and telling users about changes

The Act has no section on notice versions; the rules below are practice (`อนุมาน`), built so you can prove what the user was told (section 23 "prior to or at the time of collection").

- Give each notice a version and effective date at the top: `v3 · มีผลตั้งแต่ 2027-01-15`. Keep every old version public at a stable URL (`/privacy/v2`).
- Store the version with the data it covers: `policy_version` already sits in the `consent` table; add `notice_version` to the sign-up record.
- Classify each change before release:

| Change | What to do |
|---|---|
| Wording, contact address, a new processor of the same category | Publish the new version, update the date, list changes at the top |
| New data type, new category of recipient, longer retention, transfer abroad | Notify users in the app and by email before it takes effect, update store labels and Data safety form the same day |
| A new purpose | Section 21: new notice and, where consent is the basis, new consent before use. Do not collect for it until the user agrees |

- A store label change and a notice change go out together; a mismatch is a common store rejection reason `(ยังไม่ได้ตรวจ)`.

## 6 · Heading skeleton

Use the same order in both languages so a reader can switch. Fill each heading from the inventory; delete headings that do not apply rather than writing "not applicable".

| # | ภาษาไทย | English |
|---|---|---|
| 0 | ประกาศความเป็นส่วนตัว · ฉบับที่ {n} · มีผลตั้งแต่ {วันที่} | Privacy Notice · Version {n} · Effective {date} |
| 1 | เราคือใคร และติดต่อเราได้อย่างไร | Who we are and how to contact us |
| 2 | ข้อมูลที่เราเก็บ และแหล่งที่มา | Data we collect and where it comes from |
| 3 | เราใช้ข้อมูลเพื่ออะไร และฐานทางกฎหมาย | Why we use it and our legal basis |
| 4 | ข้อมูลที่จำเป็นต้องให้ และผลถ้าไม่ให้ | Data you must provide and what happens if you do not |
| 5 | ผู้ที่เราเปิดเผยข้อมูลให้ (รวมผู้ให้บริการและ SDK) | Who we share it with (including service providers and SDKs) |
| 6 | การส่งข้อมูลไปต่างประเทศ | Transfers outside Thailand |
| 7 | ระยะเวลาที่เก็บข้อมูล | How long we keep it |
| 8 | การดูแลความปลอดภัยของข้อมูล | How we keep it safe |
| 9 | สิทธิของคุณ และวิธีใช้สิทธิในแอป | Your rights and how to use them in the app |
| 10 | การถอนความยินยอม และการลบบัญชี | Withdrawing consent and deleting your account |
| 11 | คุกกี้และเครื่องมือวิเคราะห์ | Cookies and analytics |
| 12 | ข้อมูลของผู้เยาว์ | Children's data |
| 13 | การเปลี่ยนแปลงประกาศนี้ และฉบับก่อนหน้า | Changes to this notice and earlier versions |
| 14 | การร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล | Complaints to the Personal Data Protection Committee Office |

Example line for heading 3:

> ที่อยู่สำหรับจัดส่ง · เพื่อส่งสินค้าที่คุณสั่ง · ฐานสัญญา · เก็บ 5 ปีหลังคำสั่งซื้อสุดท้าย

Heading 12: section 20 sets rules for consent from minors; check the age thresholds with a lawyer before collecting children's data `(ยังไม่ได้ตรวจ)`.

## Sources

- S1 [Personal Data Protection Act B.E. 2562 (2019), unofficial English translation, PDPC](https://www.pdpc.or.th/wp-content/uploads/2023/12/2_Personal-Data-Protection-Act-2019.pdf) · sections 19, 21, 23, 25, 73 · checked 2026-12-02
- S2 [Royal Gazette, Vol. 136, Part 69 Kor, 27 May 2019](https://www.ratchakitcha.soc.go.th/DATA/PDF/2562/A/069/T_0052.PDF) · download refused (HTTP 403) on 2026-12-02, Thai text `(ยังไม่ได้ตรวจ)`
- S3 [App Store Review Guidelines 5.1.1](https://developer.apple.com/app-store/review/guidelines/) · checked 2026-12-02
- S4 [App privacy details on the App Store](https://developer.apple.com/app-store/app-privacy-details/) · checked 2026-12-02
- S5 [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311) · checked 2026-12-02
- S6 [Google Play Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469) · checked 2026-12-02
