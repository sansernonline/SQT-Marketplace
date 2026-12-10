---
name: mobile-engineering
description: Use when building a mobile app in code, such as offline sync, local data, push or a store release
argument-hint: <mobile-architecture | aso-audit> <details>
---

# mobile-engineering

Mobile app engineering: architecture · performance · App Store / Play Store listings (for screen design use `ui-craft` part `mobile-app-design`)

**Open only the files that match the job.** Do not read them all, because each file is the full guide to its topic.

## Topics

| Use when | Read |
|---|---|
| designing mobile app architecture — choosing between MVVM, MVI, Clean Architecture, navigation patterns, dependency injection, offline-first patterns, state management. Native and cross-platform | [`references/mobile-architecture-patterns.md`](references/mobile-architecture-patterns.md) |
| optimizing mobile app performance — frame rate, launch time, memory, battery, network efficiency. Patterns for iOS and Android | [`references/mobile-performance.md`](references/mobile-performance.md) |
| making screens usable with TalkBack, VoiceOver or Flutter `Semantics` (labels · grouping · custom actions · test steps) | [`../ui-craft/references/accessibility-native.md`](../ui-craft/references/accessibility-native.md) |
| optimizing App Store / Play Store listings — keyword research, screenshots, descriptions, A/B testing, localization, rating strategy. Both stores covered | [`references/app-store-optimization.md`](references/app-store-optimization.md) |

## Role guides

An agent called in for this area opens its own role file before starting.

| Role | Read | Agent |
|---|---|---|
| optimizing app store presence — App Store + Google Play listings, screenshots, keywords, ratings, A/B testing store pages, conversion rate optimization | [`references/agent-aso-specialist.md`](references/agent-aso-specialist.md) | `growth-specialist` |
| building native Android apps with Kotlin/Jetpack Compose — UI, networking, persistence, Play Store submission, platform-specific features (Material Design, Wear OS, Auto) | [`references/agent-android-engineer.md`](references/agent-android-engineer.md) | `mobile-engineer` |
| building native iOS apps with Swift/SwiftUI — UI, networking, persistence, App Store submission, platform-specific features (HealthKit, ARKit, Apple Pay, push notifications) | [`references/agent-ios-engineer.md`](references/agent-ios-engineer.md) | `mobile-engineer` |
| building cross-platform mobile apps — React Native, Flutter, Kotlin Multiplatform. Helps choose framework, architecture, and platform-specific bridges | [`references/agent-cross-platform-engineer.md`](references/agent-cross-platform-engineer.md) | `mobile-engineer` |

## Agents in this area

`growth-specialist` · `mobile-engineer`

## Modes (run as a command)

`/software-development:mobile-engineering <mobile-architecture | aso-audit> <details>`

Two modes. Read the first word of **$ARGUMENTS**: if it names a mode, run that mode on the rest; otherwise pick the mode that fits the request and say which one you chose.

| Mode | What it does |
|---|---|
| `mobile-architecture` | Design mobile app architecture using mobile-engineer agent. Covers framework choice, state management, navigation. |
| `aso-audit` | Audit App Store / Play Store listing (App Store Optimization, ASO) using growth-specialist agent. |

Full steps of each mode → [references/design-modes.md](references/design-modes.md)
