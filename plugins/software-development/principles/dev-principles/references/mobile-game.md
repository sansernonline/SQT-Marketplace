# Principle · Mobile apps and games
> Apps and games must work in real life on devices with dropped signal, limited battery, and many kinds of users, while passing store review and treating players fairly.

## What good work looks like
1. **The app does its main job offline, keeping data on the device as the source of truth and syncing later.** Mobile signal drops all the time, so an app that always depends on the network breaks often. · Check by eye: with the network off, the app still opens with the latest data and can save work. When the network returns it syncs by itself, and you know how data conflicts are handled (S1, S2, S3)
2. **Do background work only when needed. Defer and batch work and let the system schedule it, instead of polling the server.** Waking the device and using the network often drain the most battery. · Check by eye: no frequent polling, background work uses the system scheduler, and the crash rate and Application Not Responding (ANR) rate stay within the quality thresholds the app store publishes, which affect the app's visibility. Check the latest thresholds in the store console (S4, S5, S6)
3. **Follow store rules from the start, not after a rejection.** An app that clears store review slowly or gets removed cannot ship bug fixes. · Check by eye: an app that can create accounts has an in-app delete-account button, and the data declared on the store page matches what the app and its SDKs actually collect (S7, S8, S9)
4. **Ask only for permissions a feature needs, ask when the user is using that feature, and keep the app usable if the user refuses.** Asking for many permissions or asking too early leads to permanent refusals, and collecting more than needed risks breaking the law. · Check by eye: no permission dialog on first launch, and an explanation comes before each request · **Thailand only**: Section 22 of the พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล (Personal Data Protection Act, PDPA) limits collection to what is necessary for the stated purpose (S10, S11, S12)
5. **Every kind of user can use it, including screen-reader users, users with enlarged text, and users with big fingers.** Many users rely on these features, and international standards already set the criteria. · Check by eye: every button has a label the screen reader can read, enlarged text does not overflow, text color contrast is at least 4.5:1, touch targets are at least 24 x 24 CSS pixels per WCAG 2.2, and color alone does not carry meaning (S13, S14, S15)
6. **The game responds at once and gives feedback for every action.** Feedback must come fast enough to feel simultaneous with the action, and a frame that exceeds the per-frame budget makes the image stutter (see the numbers in the `game-development` skill). · Check by eye: on press you see or hear the result immediately, and the picture stays smooth on the lowest-end supported device (S16, S17, S18)
7. **Teach by playing, one concept at a time, skippable, and make the player prove they can do it before moving on.** Long explanations before play get skipped, while doing it right away is remembered better and does not overwhelm new players. · Check by eye: the player reaches real play quickly, there is no pop-up asking for a rating or notifications before play, and the how-to-play can be reopened (S19, S20, S21)
8. **Charge money honestly: clear prices, no accidental purchases, and disclose drop rates before payment.** Players, especially children, who are tricked into paying cause both harm and penalties. · Check by eye: a loot box shows the chance of each item before purchase, a purchase needs clear confirmation, and cancelling is as easy as subscribing (S7, S22, S23, S24)

## Common mistakes
- Ask for all permissions at app launch → users refuse permanently and features stop working (S10)
- Use an external SDK without reviewing what it collects → declared data does not match reality and the store rejects the app (S9)
- Sync with no conflict rules → user data is silently overwritten (S1)
- Cram the whole tutorial at the start of the game → players skip it and never understand the real mechanics (S19, S21)
- Put the buy button next to a frequently pressed button, or charge on a single tap → users are charged by accident (S23, S24)
- Test smoothness only on the team's powerful devices → low-end devices stutter and get low ratings (S17, S6)

## Use with
skills: `mobile-engineering` · `ui-craft` part `mobile-app-design` · `game-development` · `pdpa-compliance` · `domain-systems` · playbook: `feature` · `prototype` · `ship` · `performance`

## Sources (checked 2026-11-27)
- S1 · Build an offline-first app, Android Developers · https://developer.android.com/topic/architecture/data-layer/offline-first · Principle 1(local data as source of truth, sync, conflict handling)
- S2 · The Offline Cookbook, web.dev · https://web.dev/articles/offline-cookbook · Principle 1
- S3 · waitsForConnectivity, Apple Developer Documentation · https://developer.apple.com/documentation/foundation/urlsessionconfiguration/waitsforconnectivity · Principle 1
- S4 · Choose background work, Android Developers · https://developer.android.com/develop/background-work/background-tasks · Principle 2(avoid polling, use push and a scheduler)
- S5 · Energy Efficiency Guide for iOS Apps, Apple · https://developer.apple.com/library/archive/documentation/Performance/Conceptual/EnergyGuide-iOS/index.html · Principle 2(stay idle when not in use, batch network work)
- S6 · Android vitals, Android Developers · https://developer.android.com/topic/performance/vitals · Principle 2(crash/ANR quality thresholds the store publishes; check current values in the console)
- S7 · App Store Review Guidelines, Apple · https://developer.apple.com/app-store/review/guidelines/ · Principle 3, 8(5.1.1(v) in-app account deletion, 3.1.1 disclosing random-item odds)
- S8 · Understanding Google Play's app account deletion requirements, Google Play Console Help · https://support.google.com/googleplay/android-developer/answer/10144311 · Principle 3(must offer a way to delete the account and data)
- S9 · Provide information for Google Play's Data safety section, Google · https://support.google.com/googleplay/android-developer/answer/10787469 · Principle 3
- S10 · Request runtime permissions, Android Developers · https://developer.android.com/training/permissions/requesting · Principle 4
- S11 · Privacy, Human Interface Guidelines, Apple · https://developer.apple.com/design/human-interface-guidelines/privacy · Principle 4
- S12 · Personal Data Protection Act B.E. 2562 (unofficial English translation) · https://pdpa.msu.ac.th/wp-content/uploads/2022/05/EN-PDPA-2019.pdf · Principle 4(Section 22, only what is necessary)
- S13 · Web Content Accessibility Guidelines (WCAG) 2.2, W3C · https://www.w3.org/TR/WCAG22/ · Principle 5(SC 1.4.3 ratio 4.5:1, SC 1.4.1 not color alone, SC 2.5.8 target size 24 x 24 CSS pixels)
- S14 · Accessibility principles, Android Developers · https://developer.android.com/guide/topics/ui/accessibility/principles · Principle 5(labels for TalkBack, not color alone)
- S15 · Mobile Accessibility: How WCAG Applies to Mobile, W3C · https://www.w3.org/TR/mobile-accessibility-mapping/ · Principle 5
- S16 · Response Times: The 3 Important Limits, Nielsen Norman Group · https://www.nngroup.com/articles/response-times-3-important-limits/ · Principle 6(response time that feels instant)
- S17 · Slow rendering, Android Developers · https://developer.android.com/topic/performance/vitals/render · Principle 6(per-frame time budget)
- S18 · Is your game juicy enough?, Game Developer (Jonasson and Purho, GDC) · https://www.gamedeveloper.com/design/video-is-your-game-juicy-enough- · Principle 6
- S19 · Onboarding for Games, Apple Developer · https://developer.apple.com/app-store/onboarding-for-games/ · Principle 7
- S20 · Onboarding techniques, Roblox Creator Docs · https://create.roblox.com/docs/production/game-design/onboarding-techniques · Principle 7
- S21 · Teaching Game Mechanics: A Hierarchy of Learning, Game Developer · https://www.gamedeveloper.com/design/teaching-game-mechanics-a-hierarchy-of-learning · Principle 7
- S22 · Monetization and Ads policy (randomized virtual items), Google Play Developer Policy Center · https://support.google.com/googleplay/android-developer/answer/9858738 · Principle 8(disclose odds before purchase)
- S23 · Fortnite video game maker Epic Games to pay more than half a billion dollars, FTC · https://www.ftc.gov/news-events/news/press-releases/2022/12/fortnite-video-game-maker-epic-games-pay-more-half-billion-dollars-over-ftc-allegations · Principle 8(single tap charges money)
- S24 · Bringing Dark Patterns to Light, FTC staff report 2022 · https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf · Principle 8(hidden fees, hard to cancel, children's apps)
