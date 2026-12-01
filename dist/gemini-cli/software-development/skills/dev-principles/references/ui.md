# Principle · Application screens (web, mobile, Windows): easy to use, accessible, consistent, every state covered
> A screen must let everyone finish the task they came for, with the input device they use, and always know what is happening. (Visual direction and avoiding an AI look are in `ui-craft` and superuser `design-gate`; this file does not repeat them.)

## What good work looks like
1. **Always show the user the status, choosing the indicator by how long the task takes.** Users lose focus when nothing responds. Check by eye: beyond 1 second there is an indicator that work is in progress; beyond about 10 seconds there is a progress bar and a way to cancel; a skeleton is used for content areas on first load, never for buttons or input fields (S3, S4, S5)
2. **An empty page must explain itself and offer a next step, never sit blank.** A blank area leaves users unsure whether it is loading, broken or has no data. Check by eye: it separates 3 cases (no data yet, search found nothing, fetch failed), each with a short message and one primary button, and it never shows "ไม่พบข้อมูล" (no data found) while still loading (S6, S7, S3)
3. **An error message says what happened and how to fix it, sits next to the faulty field, and keeps what the user typed.** A bare "เกิดข้อผิดพลาด" (an error occurred) does not help anyone fix it. Check by eye: the message is specific, does not blame the user, does not rely on red alone, a long form has an error summary at the top, and going back keeps the data (S8, S9, S2, S3)
4. **Be consistent inside the app and with platform conventions.** Users learned from other apps, and breaking convention adds thinking load. Check by eye: the label, button position and icon for one function are the same on every page, and standard Windows, iOS, Android or web components are used instead of invented ones (S10, S3, S11)
5. **Offer undo before asking for confirmation, and ask only for actions that cannot be undone.** Frequent questions teach users to click through. Check by eye: confirm-dialog buttons are written as the action ("ลบไฟล์" (delete file), not "ตกลง" (OK)), say what will be lost, and default focus is not on the destructive button (S12, S3, S13)
6. **Everything works with the keyboard alone, and the focus position is always visible.** Many users do not use a mouse, including screen reader users. Check by eye: Tab passes through every control in the order the eye sees, there is no keyboard trap, the focus indicator is clearly visible, and it is not fully hidden by sticky bars or overlays (WCAG 2.2 criterion 2.4.11) (S13, S2, S14)
7. **Controls are large enough to hit, and there is an alternative to dragging.** Fingertips and shaky hands miss small targets easily. Check by eye: web minimum 24×24 CSS px (WCAG 2.5.8) or enough spacing; Android 48×48 dp; iOS standard controls 44×44 pt (minimum 28×28 pt); and every drag has a button or tap that does the same (WCAG 2.5.7) (S1, S2, S15, S14)
8. **Readable and understandable by everyone.** Text contrast is 4.5:1 (3:1 for large or bold text); icons and borders 3:1. Check by eye: look at light, dark and high contrast modes; at 200% text size nothing is cut off or overlaps; color is paired with a shape or text; icon buttons have a name for screen readers that states the function, not the shape; and forms do not make users remember a test password or retype data already given (WCAG 3.3.7, 3.3.8) (S2, S14, S15, S9, S16)

## Common mistakes
- A spinner that runs for several seconds with no message, or a skeleton on a button → users cannot tell whether the app is stuck (S3, S4, S5)
- Showing "ไม่มีข้อมูล" (no data) while loading, or leaving the page blank after an error → users think the data is lost (S6, S7)
- Clearing the form on a wrong entry, or saying only "ไม่ถูกต้อง" (invalid) → users must start over and guess (S8, S9)
- Confirming every action → users click through without reading and then miss the truly dangerous one (S12)
- Hiding the focus outline, or building controls that work only with a mouse and dragging → keyboard and screen reader users cannot work (S13, S1, S2)
- Using color alone for status, or testing only light mode → color-blind users and dark or high contrast mode users cannot see it (S2, S9, S14, S16)

## Use with
skills: `ui-craft` · `design-system` · `web-audit` · `i18n-and-locale` · playbook: `visual-parity` · `review` · `feature` · visual direction and "not looking like AI": superuser `design-gate` · general design method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- S1 · What's New in WCAG 2.2, W3C WAI · https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ · principles 6, 7, 8 (2.4.11, 2.5.7, 2.5.8, 3.3.7, 3.3.8)
- S2 · Web Content Accessibility Guidelines (WCAG) 2.2, W3C · https://www.w3.org/TR/WCAG22/ · principles 3, 6, 7, 8 (1.4.3, 1.4.4, 1.4.11, 3.3.1)
- S3 · 10 Usability Heuristics for User Interface Design, Nielsen Norman Group · https://www.nngroup.com/articles/ten-usability-heuristics/ · principles 1–5
- S4 · Response Times: The 3 Important Limits, Nielsen Norman Group · https://www.nngroup.com/articles/response-times-3-important-limits/ · principle 1 (0.1 / 1 / 10 seconds)
- S5 · Loading pattern, IBM Carbon Design System · https://carbondesignsystem.com/patterns/loading-pattern/ · principle 1
- S6 · Designing Empty States in Complex Applications, Nielsen Norman Group · https://www.nngroup.com/articles/empty-state-interface-design/ · principle 2
- S7 · Empty states pattern, IBM Carbon Design System · https://carbondesignsystem.com/patterns/empty-states-pattern/ · principle 2
- S8 · Error-Message Guidelines, Nielsen Norman Group · https://www.nngroup.com/articles/error-message-guidelines/ · principle 3
- S9 · Error message, GOV.UK Design System · https://design-system.service.gov.uk/components/error-message/ · principles 3, 8
- S10 · Consistency and Standards, Nielsen Norman Group · https://www.nngroup.com/articles/consistency-and-standards/ · principle 4
- S11 · Design Windows apps, Microsoft Learn · https://learn.microsoft.com/en-us/windows/apps/design/ · principle 4 (Fluent, light/dark/high contrast themes)
- S12 · Confirmation Dialogs Can Prevent User Errors (If Not Overused), Nielsen Norman Group · https://www.nngroup.com/articles/confirmation-dialog/ · principle 5
- S13 · Keyboard design guidelines, Microsoft Learn (Windows apps) · https://learn.microsoft.com/en-us/windows/apps/design/input/keyboard-interactions · principles 5, 6
- S14 · Accessibility, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/accessibility · principles 6, 7, 8 (44/28 pt, Full Keyboard Access, not relying on color alone)
- S15 · Accessibility essentials for Android apps, Android Developers · https://developer.android.com/guide/topics/ui/accessibility/apps · principles 7, 8 (48 dp, 4.5:1 / 3:1, contentDescription)
- S16 · Accessibility Principles (POUR), W3C WAI · https://www.w3.org/WAI/fundamentals/accessibility-principles/ · principle 8
