#!/usr/bin/env node
// Find and clear build leftovers a project can make again (../guide.md step 15)
//   node free-space.mjs "<folder>" [--days 14]            list them, biggest first · deletes nothing
//   node free-space.mjs "<folder>" [--days 14] --yes      delete the ones marked "delete"
//   node free-space.mjs --self-test
// "delete" needs all of: a known name beside the file that rebuilds it · ignored by git, with nothing tracked and no other repository inside · no file written in that project for --days days · no running program started from that project
// Windows does not say where a program runs: "node server.js" counts as running here when this project has that file beside the leftover
// Not seen there: a program whose command names no file ("python -m app"). Read the list and stop such a program first
// Anything less certain is shown as "keep" with the reason · links are never followed
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { existsSync, lstatSync, readlinkSync, realpathSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { snapshot } from "./processes.mjs";

const DAY = 86_400_000;
const LOCKS = /^(package-lock\.json|npm-shrinkwrap\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/;
// name → is it a build leftover here? names = the files beside it · a folder that may hold a finished product (bin/Release, dist, publish) is not in this list
const REBUILT = {
  node_modules: (names) => names.some((n) => LOCKS.test(n)) || "no lock file, so an install could bring other versions",
  obj: (names) => names.some((n) => /\.(cs|fs|vb)proj$/.test(n)),
  ".next": (names) => names.includes("package.json"),
  ".turbo": (names) => names.includes("package.json"),
  ".dart_tool": (names) => names.includes("pubspec.yaml"),
  __pycache__: () => true,
  ".pytest_cache": () => true,
  ".mypy_cache": () => true,
  ".ruff_cache": () => true,
};
// Places that may hold a finished product or something kept on purpose are not even entered
const SKIP = new Set([".git", ".workspace", "_to_delete", ".venv", "venv", "dist", "publish", "release", "releases", "backup", "keep"]);
export const NO_REPOSITORY = "not in a git repository";
const PROGRAM_DATA = "a program run from here may have saved data in it: look inside, then delete it by hand";
const DOTNET_PROJECT = /\.(cs|fs|vb)proj$/;
// Cargo keeps the finished program directly in target/debug and target/release; these folders beside it hold only what the next build makes again
const CARGO_PARTS = ["debug", "release"].flatMap((profile) => ["deps", "build", "incremental", ".fingerprint"].map((part) => [profile, part]));

const entries = (dir) => { try { return readdirSync(dir, { withFileTypes: true }); } catch { return []; } };
const sizeOf = (dir) => entries(dir).reduce((sum, e) => { try { return sum + (e.isDirectory() ? sizeOf(join(dir, e.name)) : lstatSync(join(dir, e.name)).size); } catch { return sum; } }, 0);

export function findLeftovers(root) {
  const found = [];
  const walk = (dir) => {
    const list = entries(dir), names = list.map((e) => e.name);
    for (const e of list) {
      if (!e.isDirectory() || SKIP.has(e.name.toLowerCase())) continue; // a link is not a directory here
      const path = join(dir, e.name), rule = Object.hasOwn(REBUILT, e.name) && REBUILT[e.name](names);
      if (rule) { found.push({ path, doubt: rule === true ? "" : rule }); continue; }
      if (e.name === "bin" && names.some((n) => DOTNET_PROJECT.test(n))) {
        if (entries(path).some((x) => x.isDirectory() && x.name === "Debug")) found.push({ path: join(path, "Debug"), doubt: PROGRAM_DATA });
        continue;
      }
      if (e.name === "target" && names.includes("Cargo.toml")) {
        for (const [profile, part] of CARGO_PARTS) if (entries(join(path, profile)).some((x) => x.isDirectory() && x.name === part)) found.push({ path: join(path, profile, part), doubt: "" });
        continue;
      }
      walk(path);
    }
  };
  walk(root);
  return found;
}

const git = (cwd, ...args) => spawnSync("git", ["-C", cwd, ...args], { encoding: "utf8", windowsHide: true });

// Last sign of work: the repository's index and log, the leftover itself, and the files around it
function lastUsedMs(path) {
  const around = dirname(path), at = (p) => { try { return statSync(p).mtimeMs; } catch { return 0; } };
  const gitDir = git(around, "rev-parse", "--absolute-git-dir").stdout.trim();
  const near = entries(around).flatMap((e) => [join(around, e.name), ...(e.isDirectory() ? entries(join(around, e.name)).map((x) => join(around, e.name, x.name)) : [])]);
  const top = git(around, "rev-parse", "--show-toplevel").stdout.trim();
  const edited = git(top, "ls-files", "-z", "-mo", "--exclude-standard").stdout.split("\0").filter(Boolean).map((f) => join(top, f));
  return [path, ...["index", "HEAD", "logs/HEAD"].map((f) => join(gitDir, f)), ...near, ...edited].reduce((newest, p) => Math.max(newest, at(p)), 0);
}

const holdsRepository = (dir) => entries(dir).some((e) => e.name.toLowerCase() === ".git" || (e.isDirectory() && holdsRepository(join(dir, e.name))));

// Everything that shows where the running programs live · fails when the list cannot be read, and then nothing is deleted
export function programPaths() {
  const plain = (text) => String(text ?? "").replaceAll("\\", "/").toLowerCase();
  const all = snapshot(), own = new Set([process.pid]); // this script and the shells and session above it
  for (let up = process.ppid; up && !own.has(up); up = all.find((p) => p.pid === up)?.parent) own.add(up);
  return all.filter((p) => !own.has(p.pid) && !/free-space\.mjs/.test(p.command ?? "")).map((p) => {
    let folder = "";
    try { folder = readlinkSync(`/proc/${p.pid}/cwd`); } catch { /* only Linux shows it */ }
    return `${plain(p.command)}\n${plain(p.file)}\n${plain(folder)}/`;
  });
}

// A .git in any folder above, even a broken one
const isInRepository = (dir) => existsSync(join(dir, ".git")) || (dirname(dir) !== dir && isInRepository(dirname(dir)));

// Why git says this may not be made again, or ""
export function gitDoubt(path) {
  if (holdsRepository(path)) return "holds another git repository";
  const around = dirname(path), ignored = git(around, "check-ignore", "-q", path);
  if (ignored.status === 1) return "git does not ignore it";
  if (ignored.status !== 0) return isInRepository(around) ? "git cannot read the repository around it" : NO_REPOSITORY;
  const tracked = git(around, "ls-files", "--", path);
  return tracked.status !== 0 || tracked.stdout.trim() ? "git tracks a file inside it" : "";
}

// "node server.js" names no folder: any project with that file beside the leftover may be the one
const RELATIVE_SCRIPT = /(?<=[\s"'])(?:\.\/)?[\w@.-]+(?:\/[\w@.-]+)*\.(?:[cm]?[jt]s|py|rb|php|dll|jar|exe)(?=[\s"']|$)/g;
const runsScriptOf = (project, program) => (program.split("\n")[0].match(RELATIVE_SCRIPT) ?? []).some((script) => existsSync(join(project, script)));

export function judge({ path, doubt }, { days, now = Date.now(), programs }) {
  if (doubt) return doubt;
  const refusal = gitDoubt(path);
  if (refusal) return refusal;
  const project = git(dirname(path), "rev-parse", "--show-toplevel").stdout.trim().toLowerCase();
  if (programs.some((p) => p.includes(`${project}/`))) return "a running program was started from this project";
  if (programs.some((p) => runsScriptOf(dirname(path), p))) return "a running program may have been started here";
  const idleDays = Math.floor((now - lastUsedMs(path)) / DAY);
  return idleDays < days ? `used ${Math.max(0, idleDays)} day(s) ago` : "";
}

export function plan(root, options) {
  const found = findLeftovers(realpathSync.native(root)); // the real name, as programs and git show it
  if (!found.length) return [];
  options = { programs: programPaths(), ...options };
  return found.map((item) => ({ path: item.path, bytes: sizeOf(item.path), keep: judge(item, options) })).sort((a, b) => b.bytes - a.bytes);
}

const mb = (bytes) => `${(bytes / 1024 ** 2).toFixed(0)} MB`;
const total = (rows) => mb(rows.reduce((sum, r) => sum + r.bytes, 0));

function main(argv) {
  const at = argv.indexOf("--days"), days = at < 0 ? 14 : Number(argv[at + 1]);
  const rest = argv.filter((a, i) => a !== "--yes" && (at < 0 || (i !== at && i !== at + 1)));
  if (rest.length !== 1 || rest[0].startsWith("--") || !(days >= 1)) throw new Error('use: free-space.mjs "<folder>" [--days 14] [--yes]');
  const root = resolve(rest[0]);
  if (!existsSync(root) || !statSync(root).isDirectory()) throw new Error(`${root} is not a folder`);
  const rows = plan(root, { days }), go = rows.filter((r) => !r.keep), stay = rows.filter((r) => r.keep);
  for (const r of go) console.log(`delete · ${mb(r.bytes)} · ${r.path}`);
  for (const r of stay.slice(0, 20)) console.log(`keep · ${mb(r.bytes)} · ${r.path} · ${r.keep}`);
  if (stay.length > 20) console.log(`keep · ${stay.length - 20} more`);
  if (!argv.includes("--yes")) return console.log(`${go.length} to delete, ${total(go)} · ${stay.length} kept, ${total(stay)} · nothing deleted yet: add --yes`);
  const failed = go.filter((r) => { try { rmSync(r.path, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }); } catch { /* shown below */ } return existsSync(r.path); });
  console.log(`deleted ${go.length - failed.length}, ${total(go.filter((r) => !failed.includes(r)))} freed`);
  if (failed.length) throw new Error(`not fully deleted (open in a program?): ${failed.map((r) => r.path).join(" · ")}`);
}

export function selfTest() {
  const root = realpathSync.native(mkdtempSync(join(tmpdir(), "free-space-self-test-")));
  let server;
  try {
    const put = (path, text = "x") => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text); };
    execFileSync("git", ["init", "-q", root]);
    put(".gitignore", "node_modules/\nobj/\nbin/\ntarget/\n__pycache__/\n");
    put("web/package-lock.json"); put("web/node_modules/a/index.js");
    put("loose/package.json"); put("loose/node_modules/a/index.js");
    put("app/app.csproj"); put("app/obj/a.dll"); put("app/bin/Debug/a.dll"); put("app/bin/Release/publish/a.exe");
    put("rust/Cargo.toml"); put("rust/target/debug/deps/a.rlib"); put("rust/target/debug/app.exe"); put("rust/target/release/app.exe");
    put("docs/obj/teapot.obj"); // only a folder of that name
    put("tool/__pycache__/a.pyc"); put("tracked/__pycache__/b.pyc");
    execFileSync("git", ["-C", root, "add", "-f", "tracked/__pycache__/b.pyc"], { stdio: "ignore" });
    const names = (rows) => rows.map((r) => r.path.slice(root.length + 1).replaceAll("\\", "/")).sort();
    put("nested/package-lock.json"); put("nested/node_modules/dep/.git/HEAD"); put("nested/node_modules/dep/unsaved.js");
    put("publish/site/package-lock.json"); put("publish/site/node_modules/a/index.js");
    const later = { days: 14, now: Date.now() + 15 * DAY };
    assert.deepEqual(names(plan(root, later).filter((r) => !r.keep)), ["app/obj", "rust/target/debug/deps", "tool/__pycache__", "web/node_modules"]);
    assert.deepEqual(names(plan(root, later).filter((r) => r.keep)), ["app/bin/Debug", "loose/node_modules", "nested/node_modules", "tracked/__pycache__"]);
    put("web/node_modules/tool/server.js", "setInterval(() => {}, 1000)");
    server = spawn(process.execPath, [join(root, "web/node_modules/tool/server.js")], { stdio: "ignore" });
    assert.ok(plan(root, later).filter((r) => !r.keep).length === 0, "a folder a running program uses would be deleted");
    server.kill();
    const kept = (command) => plan(root, { ...later, programs: [`${command}\n\n/`] }).find((r) => r.path.endsWith("node_modules") && r.path.includes("web")).keep;
    put("web/server.js");
    assert.match(kept('"c:/program files/nodejs/node.exe" server.js'), /may have been started here/);
    assert.equal(kept("node other.js"), "");
    assert.deepEqual(plan(root, { days: 14, programs: [] }).filter((r) => !r.keep), []); // written today
    // An edit deep in the project counts as work, though every folder near the leftover is old
    put("src/a/b/c/deep.ts");
    const old = new Date(Date.now() - 60 * DAY), age = (dir) => { for (const e of entries(dir)) { const p = join(dir, e.name); if (e.isDirectory()) age(p); if (e.name !== "deep.ts") utimesSync(p, old, old); } };
    age(root);
    assert.deepEqual(plan(root, { days: 14, programs: [] }).filter((r) => !r.keep), []);
    utimesSync(join(root, "src/a/b/c/deep.ts"), old, old);
    assert.equal(plan(root, { days: 14, programs: [] }).filter((r) => !r.keep).length, 4);
  } finally {
    server?.kill();
    rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
  console.log("free-space self-test passed");
}

if (process.argv[1]?.endsWith("free-space.mjs") && fileURLToPath(import.meta.url).endsWith("free-space.mjs")) {
  try { process.argv[2] === "--self-test" ? selfTest() : main(process.argv.slice(2)); } catch (e) { console.error(`ERROR ${e.message}`); process.exitCode = 1; }
}
