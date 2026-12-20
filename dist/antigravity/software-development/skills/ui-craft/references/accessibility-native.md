# Accessibility for non-web apps — Windows, Android, iOS, Flutter

Use when: a screen is built for a native or cross-platform app (WPF · WinUI 3 · Android · iOS · Flutter) and a screen reader must be able to use it. Web pages → `web-audit` · `parts/web-app-design/guide.md`. Mobile code structure → `mobile-engineering`.

One rule: every control a sighted user can use must be reachable, named, and operable without sight, a mouse, or a swipe gesture. Standard controls do most of this for free; custom ones do none of it until you add it.

## 1 · Five checks, any platform

1. **Name** — every interactive or meaningful element has a short label saying what it is for ("Add to cart"), not its type ("button") and not its picture ("icon-3"). The screen reader adds the role itself.
2. **Role and state** — a custom toggle says "switch, on", not just its text. Use the standard control, or set role and state yourself.
3. **Order and grouping** — focus follows reading order. Related items (avatar + name + time) merge into one stop. Decorative images are hidden from the reader.
4. **Actions** — anything done by swipe, drag or long press has a second way (a menu action, a button). Label the action ("Remove article"), not "double tap and hold".
5. **Changes** — a result that appears without moving focus (toast, validation error, loaded list) is announced. Dynamic text must not be the only way to learn about it.

Also keep: contrast and tap sizes from `screen-rules.md` (section 5, 8) · never colour as the only cue · layout survives system text scaling and high contrast.

## 2 · Per platform

| Platform | Screen reader | Name and role | Group / hide | Announce a change | Test tool |
|---|---|---|---|---|---|
| WPF · WinUI 3 (Windows UI Automation, UIA) | Narrator | `AutomationProperties.Name` on controls with no text; custom control → its own automation peer | `AutomationProperties.AccessibilityView` to hide or expose | live-region or peer event (verify in current API page) | Accessibility Insights for Windows (Live Inspect, FastPass) · Narrator · `Inspect` |
| Android (Compose) | TalkBack | `Modifier.semantics { contentDescription = ... }` · `role` · `stateDescription` | `semantics(mergeDescendants = true)` · `contentDescription = null` for decoration · `clearAndSetSemantics` | `liveRegion` semantics | TalkBack on a device · Accessibility Scanner (verify) |
| iOS (SwiftUI) | VoiceOver | `.accessibilityLabel` · `.accessibilityAddTraits(.isHeader)` | `.accessibilityElement(children: .combine)` · `.accessibilityHidden(true)` | post an accessibility announcement (verify API name) | VoiceOver on a device · Xcode Accessibility Inspector (Audit tab) |
| Flutter | TalkBack + VoiceOver | `Semantics(label:, button: true)` around custom widgets | `MergeSemantics` · `ExcludeSemantics` / `excludeSemantics: true` | `SemanticsService.announce` | `meetsGuideline(labeledTapTargetGuideline / androidTapTargetGuideline / iOSTapTargetGuideline / textContrastGuideline)` in widget tests, then a real screen reader |

Notes:
- Android: in a list, give each item a unique label; use unique pane titles per screen, not "List" or "Details".
- Android: for swipe-to-dismiss or drag, add `customActions` so TalkBack, Voice Access and Switch Access can do it.
- Flutter web: screen-reader users must switch semantics on; `SemanticsBinding.instance.ensureSemantics()` does it for them.
- Flutter: `Semantics` on a stock `Material` widget usually duplicates what it already exposes; add it only to custom ones.

## 3 · Windows manual pass (Narrator)

1. Start Narrator with Windows key + Ctrl + Enter. Tab through the screen: each control reads name, state and type.
2. Press Caps Lock + Enter on a control to invoke it; Ctrl + Caps Lock + F12 turns on developer mode that masks the screen to show only what Narrator can see.
3. Complete the main task with the monitor off.
4. Check a high-contrast theme and 150-200 percent display scaling.
Run Accessibility Insights FastPass first; it finds most missing names in minutes.

## 4 · Done when

- Each of the 5 checks passes on every screen, on the real screen reader of each target platform (the emulator alone is not enough).
- Automated check (Accessibility Insights · Xcode Audit · Flutter `meetsGuideline`) has 0 critical findings, or each exemption has an owner and a date.
- Say which platform you tried and which you did not.

## Sources

Checked 2026-12-10:
- Windows testing and Narrator steps: https://learn.microsoft.com/en-us/windows/apps/design/accessibility/accessibility-testing
- Android semantics, merge, custom actions: https://developer.android.com/guide/topics/ui/accessibility/principles
- Flutter screen readers and web semantics: https://docs.flutter.dev/ui/accessibility/assistive-technologies
- Apple VoiceOver modifiers and Accessibility Inspector are written from general knowledge; the Apple page returned no body text. `(รอยืนยัน · ภายนอก: เปิด developer.apple.com/documentation/accessibility เทียบชื่อ API ของ announcement)`
- WPF automation peer page returned 404. `(รอยืนยัน · ภายนอก: หน้า Microsoft Learn ของ AutomationPeer และ live region สำหรับ WPF/WinUI 3)`
- Flutter `Semantics` / `MergeSemantics` / `meetsGuideline` code is from API knowledge; check the API reference when writing code.
