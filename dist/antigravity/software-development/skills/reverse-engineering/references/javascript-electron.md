# JavaScript and Electron apps

Ideas adapted from REA's `javascript-applications.md` (MIT · © 2026 morluto), rewritten to use local scripts and never run the app's code.

## 1 · Find the code

| Where the app keeps its code | What to do |
|---|---|
| `resources/app.asar` | Run `python -I scripts/asar_extract.py list <app.asar>` first, then `extract <app.asar> _to_delete/re/<ชื่อ>/app` |
| `resources/app.asar.unpacked/` | Files kept outside the archive (often `.node` and binaries). Copy this folder next to the extracted output |
| `resources/app/` | The code is not packed. Read it directly |
| Web app | Load the bundle from the user's own site, or take it from the build folder (see [web-and-network](web-and-network.md)) |

- `asar_extract.py` rejects paths that contain `..`, full paths or drive letters, so no file lands outside the target folder. It skips symlinks. It warns when a file does not match the integrity hash in the header (the archive was changed after the build).
- Safe to re-run. Existing files are overwritten with the same content.

## 2 · Read in this order

1. `package.json` — name, version, `main` (entry point of the main process) and dependencies
2. The `main` file — where it creates `BrowserWindow` and which `webPreferences` it sets (`nodeIntegration` · `contextIsolation` · `sandbox` · `preload`)
3. The preload script — what `contextBridge.exposeInMainWorld` exposes to the web page
4. IPC channels (Inter-Process Communication, the message channel between processes): find `ipcMain.handle` · `ipcMain.on` · `ipcRenderer.invoke` · `ipcRenderer.send`, then pair them only by channel names written as literal strings that match exactly
5. `.node` files (native modules) — these are binaries, so continue with [native-binaries](native-binaries.md)

```bash
grep -rnoE "ipc(Main|Renderer)\.(handle|on|invoke|send)\(['\"][^'\"]+" _to_delete/re/<ชื่อ>/app --include=*.js | head -50
```

## 3 · Recover the original from source maps

```bash
python -I scripts/sourcemap_list.py _to_delete/re/<ชื่อ>/app                    # maps found · original file names
python -I scripts/sourcemap_list.py _to_delete/re/<ชื่อ>/app --extract _to_delete/re/<ชื่อ>/src
```

- A map with `sourcesContent` has the original text (TypeScript · JSX) embedded. The script writes it out and strips `webpack://`, `..` and drive letters, so no file lands outside the folder.
- For a map that points to an external URL, the script only reports it and does not download. To download, ask the user, and the URL must belong to the user's own site.
- Source recovered from a map is still evidence, not delivered source. It may be older than the code that was actually built, so compare function names against the bundle.

## 4 · Minified code

- Format it with a formatter the project already has (for example Prettier in the project's `node_modules`). If there is none, read it as is and search for strings seen on screen or in errors.
- Minified names (`a` `b` `e`) and webpack module numbers are not identities. Use strings · API names · routes as anchors.
- Everything found from syntax is `จากแหล่ง` (from source). Never conclude from reading alone that the code actually runs or that a gate is actually enforced.

## 5 · Compare 2 versions

- Extract each version once, then compare the file lists and SHA-256 (see [evidence-ledger](evidence-ledger.md#4--compare-2-versions-or-2-files)).
- Say "added" or "missing" only after you have checked the other side in full.
- A value computed at run time stays unknown until you see it at run time (ask first, following [runtime-observation](runtime-observation.md)).
