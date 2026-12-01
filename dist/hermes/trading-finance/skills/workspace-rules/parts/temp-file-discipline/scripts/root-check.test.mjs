// --self-test: builds a fake project in os.tmpdir() and removes it at the end · runs as `node root-check.test.mjs` and as `node root-check.mjs --self-test`
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { strays, codeFolderName } from "./root-check.mjs";

function project(entries, gitignore) {
  const dir = join(mkdtempSync(join(tmpdir(), "root-check-")), "Lumio - Light Meter");
  mkdirSync(dir);
  for (const e of entries) e.endsWith("/") ? mkdirSync(join(dir, e)) : writeFileSync(join(dir, e), "");
  if (gitignore) writeFileSync(join(dir, ".gitignore"), gitignore);
  return dir;
}

const dirs = [];
const make = (...a) => { const d = project(...a); dirs.push(d); return d; };

const CASES = {
  "code folder name from the project name": () => assert.equal(codeFolderName("x/Lumio - Light Meter"), "lumio-light-meter"),
  "a clean root passes": () => assert.deepEqual(strays(make(["docs/", "ref/", "_to_delete/", "lumio-light-meter/", ".git/", "CLAUDE.md"])), []),
  "a temporary file in the root is caught": () => assert.deepEqual(strays(make(["docs/", "out.log", "render-check/"])).sort(), ["out.log", "render-check/"]),
  "--allow adds names": () => assert.deepEqual(strays(make(["README.md", "x.tmp"]), ["README.md"]), ["x.tmp"]),
  "root-level .gitignore entries are excluded": () => assert.deepEqual(strays(make(["node_modules/", "a.log", "b.txt"], "/node_modules/\n*.log\n# c\n!keep.log\nsrc/build\n")), ["b.txt"]),
  ".cache does not count as a dotfile": () => assert.deepEqual(strays(make([".cache/", ".github/"])), [".cache/"]),
};

export function selfTest() {
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n  ${e.message}`); }
  }
  for (const d of dirs) rmSync(join(d, ".."), { recursive: true, force: true });
  console.log(`self-test ${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1]?.endsWith("root-check.test.mjs")) selfTest();
