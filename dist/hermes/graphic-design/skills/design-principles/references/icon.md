# Principle · Icons
> An icon must let people grasp its meaning and recognise the app at a glance, at every size, in every theme, wherever it appears.

## What good work looks like
1. **One icon, one idea, with as few shapes as possible.** Too much detail confuses and becomes unreadable when small. · Check by eye: shrink it to half size. Can you still tell at once what it is? (S1, S2, S3, S8, S9)
2. **The whole set must look like one hand.** Equal stroke weight, corners, level of detail and viewpoint make a set look systematic. · Check by eye: line them all up in a row and squint. No icon may look heavier, lighter or rounder than the rest. (S1, S3, S8, S9)
3. **Use symbols people already know. Do not invent new ones.** Most icons have no standard meaning, and people read them from past experience. · Check by eye: hide the name and ask someone outside the team to guess. If they guess wrong or hesitate to tap, change the shape. (S1, S3, S4, S5, S8)
4. **Add a text label, except for icons known worldwide.** Most icons have no meaning everyone agrees on, and a text label clearly raises correct understanding in tests. · Check by eye: the label must always be visible, never hidden under a mouse hover. (S4, S5, S6, S8)
5. **Size and stroke weight must match the nearby text, and the icon must be centred by eye.** An icon that is heavy on one side looks tilted if you centre it by numbers. · Check by eye: put it beside text. The stroke is equally thick, it sits mid-line, and it does not look dropped or floating. (S1, S3, S7, S8)
6. **Stay clear when small, and make a separate small version when needed.** Thin strokes and fine detail vanish when scaled down, so small sizes should drop detail. · Check by eye: view it at the smallest real size (for example a 16 px tab) without zooming. The gaps between strokes must still show. (S2, S3, S8, S12)
7. **Usable by everyone: contrast, tap area and a description for screen readers.** A meaningful icon needs at least 3:1 contrast against its background (WCAG 2.2 criterion 1.4.11). Text inside an icon follows the text standard of 4.5:1. A tappable icon should have a tap area of about 44×44 pt (Apple) or 48×48 dp (Android), and never below 24×24 px (WCAG 2.2 criterion 2.5.8). · Check by eye: view it on both light and dark backgrounds, and check that an icon button has enough space around it for a finger. (S1, S3, S7, S8, S14, S15)
8. **App icons and favicons must survive cropping, theme changes and shrinking.** The system crops the image itself. On Android only the centre 66 of 108 dp is always visible, and dark or single-colour mode must still be recognisable as the same app. · Check by eye: try a circle crop and a rounded-square crop, and view light, dark and single-colour versions. The focal point must stay central and the icon must still read as the same one. (S2, S10, S11, S12, S13)

## Common mistakes
- Putting text, a command or the word "new" (ใหม่) into an app icon → hard to translate and read when small, looks cluttered and dates quickly. (S2)
- Using a photo, a screenshot or a mock UI (user interface) button as an app icon → detail is lost when small, and layers and themes cannot be separated. (S2)
- Hiding the label under a mouse hover, or relying only on an app-specific icon → people do not understand it, the function is overlooked, and it cannot be used on a touch screen. (S4, S5)
- Mixing icon sets from several sources with different stroke weight and corners → the screen looks unsystematic and visual weight scatters. (S1, S8, S9)
- Supplying an image already cropped to a shape, or adding shadows and effects inside the app icon → jagged edges, and it clashes with the system's own effects. (S2, S10)
- Using one single-colour favicon file for every theme and cramming in the full logo detail → it sinks on a dark-mode tab and turns muddy at 16 px. (S12, S13)

## Use with
skills: `icon-design` · `brand-kit` · principle: [`logo.md`](logo.md) for the beauty of the mark on an app icon · playbook: `design` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- S1 · Icons, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/icons · Supports principles 1, 2, 3, 5, 7
- S2 · App icons, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/app-icons · Supports principles 1, 6, 8 and the common mistakes
- S3 · Fluent 2 Iconography, Microsoft · https://fluent2.microsoft.design/iconography · Supports principles 1 (clarity), 2, 5, 6, 7
- S4 · Icon Usability, Nielsen Norman Group · https://www.nngroup.com/articles/icon-usability/ · Supports principles 3, 4
- S5 · Yes, Icons Need Text Labels, Nielsen Norman Group · https://www.nngroup.com/videos/icon-text-labels/ · Supports principles 3, 4
- S6 · How to Conduct Icon Usability Testing, CXL (cites UserTesting results) · https://cxl.com/blog/icon-usability-testing/ · Supports principle 4 (88/60/34%)
- S7 · Icons usage, IBM Carbon Design System · https://carbondesignsystem.com/elements/icons/usage/ · Supports principles 5, 7
- S8 · Iconography, Singapore Government Design System · https://designsystem.tech.gov.sg/foundations/iconography · Supports principles 1, 2, 3, 4, 5, 6, 7
- S9 · Iconography design, Morningstar Design System · https://design.morningstar.com/foundations/iconography?tab=Design · Supports principles 1, 2, 3
- S10 · Adaptive icons, Android Developers (Google) · https://developer.android.com/develop/ui/views/launch/icon_design_adaptive · Supports principle 8
- S11 · Icon design specifications, Google Play Console Help (Android Developers) · https://developer.android.com/distribute/google-play/resources/icon-design-specifications · Supports principle 8
- S12 · How to Favicon in 2023: six files, Evil Martians · https://evilmartians.com/chronicles/how-to-favicon-in-six-files-that-fit-most-needs · Supports principles 6, 8
- S13 · Building an adaptive favicon, web.dev (Google) · https://web.dev/articles/building/an-adaptive-favicon · Supports principle 8
- S14 · WCAG 2.2: 1.4.11 Non-text Contrast and 2.5.8 Target Size (Minimum), W3C · https://www.w3.org/TR/WCAG22/ · Supports principle 7
- S15 · Accessibility: touch targets, Material Design / Android Developers · https://developer.android.com/guide/topics/ui/accessibility/apps#large-controls · Supports principle 7
