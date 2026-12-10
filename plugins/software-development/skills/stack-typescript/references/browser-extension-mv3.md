# Browser extensions — Manifest V3 (Chrome and Chromium browsers)

Use when: building, fixing or submitting a browser extension in TypeScript. Other browsers differ (Firefox and Safari have their own manifest and store rules); this file covers Chrome. Normal TypeScript rules stay in `SKILL.md`.

Facts below checked 2026-12-10 against developer.chrome.com. They change, so reopen the page before a submission.

## 1 · Shape

| Part | Role | Trap |
|---|---|---|
| `manifest.json` (`"manifest_version": 3`) | Declares everything | Type it once and validate it in the build, not by eye |
| Service worker (`background.service_worker`) | Event handler, no DOM, no `window` | Dies when idle; no `localStorage` |
| Content script | Runs in the page, isolated world | Sees the page DOM, not the page's JS variables |
| Popup / options page | Normal HTML + TS | Closes when focus leaves; save state at once |
| Offscreen document | The DOM or audio the worker cannot have | One reason per document; create on demand |

Use a bundler (Vite · esbuild · WXT or similar) with `@types/chrome` and one `tsconfig`; the output must contain every script, because remote scripts are not allowed (section 4).

## 2 · Service worker lifetime

Chrome usually stops the worker after 30 seconds without events or extension API calls. One event or API call that runs over 5 minutes, or a `fetch()` whose response takes over 30 seconds, is cut off. A WebSocket (Chrome 116+) or message traffic on a long-lived port (Chrome 114+) keeps it alive; do not build on tricks.

- Register every listener at the top level, synchronously (`chrome.runtime.onInstalled`, `onMessage`, `alarms.onAlarm`, `action.onClicked`); a listener added inside a callback or after `await` can miss the event that woke the worker.
- Keep no state in globals. Use `chrome.storage.session` (cleared on browser close) or `chrome.storage.local` (kept); both store JSON. For big data use IndexedDB.
- Use `chrome.alarms` for timers, not `setTimeout` or `setInterval` beyond a few seconds.
- A message handler that answers later must `return true` (or return a promise) and the sender must handle "no receiver" errors.
- Test by stopping the worker in `chrome://extensions` (service worker link → DevTools → stop) and repeating the action.

## 3 · Permissions

- `permissions`, `host_permissions`: asked at install; adding one later can disable the extension until the user accepts.
- `optional_permissions`, `optional_host_permissions`: asked at runtime with `chrome.permissions.request`, called from a user action (click). The page checked does not state the user-gesture rule; test it. `(รอยืนยัน · ภายนอก: กฎ user gesture ของ permissions.request)`
- Ask for the least: a named host beats `<all_urls>`; prefer `activeTab` when the user clicks the extension to act on the current tab (verify its scope on the Chrome page before relying on it).
- Do not request what the code does not use; reviewers check that each permission is needed.
- Content Security Policy: no inline script, no `eval`, no `new Function`. Keep the default.

## 4 · Store review

- All logic must be in the submitted package. Forbidden: script tags loading outside code, `eval` of fetched strings, an interpreter for remote commands. Allowed: fetching data, images, a remote config or feature toggle whose logic is already in the package, syncing account data.
- Obfuscation is not allowed; minifying is fine. Keep source maps out of the package, in your repo.
- Review is usually a few days, sometimes weeks; over three weeks pending → contact developer support. Slower for: new developer or extension, dangerous or broad host permissions, big code changes, hard-to-read code.
- Prepare before submitting: a one-sentence single purpose · a plain reason for each permission · a privacy policy if you handle user data · screenshots. Policy details (single purpose, Limited Use of user data) sit on the developer program policies pages. `(รอยืนยัน · ภายนอก: เปิดหน้า Developer Program Policies แล้วตรวจข้อ single purpose และ user data)`
- Publishing and the developer account are owner-only actions: prepare the package and listing text, mark "รออนุมัติ".

## 5 · Check before done

- `tsc --noEmit` 0 errors; build output loads unpacked in Chrome with 0 errors on `chrome://extensions`.
- The main flow still works after stopping the service worker once.
- `manifest.json` lists no permission the code does not use; no remote code, no `eval`.
- Packed zip contains no source maps, `.env`, or test fixtures.

## Sources (checked 2026-12-10)
- https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle
- https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions
- https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements
- https://developer.chrome.com/docs/webstore/review-process
