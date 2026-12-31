#!/usr/bin/env node
// Set a project up so the agent can work to the end: .gitignore · merge permissions in .claude/settings.local.json · personal rules in ~/.claude/CLAUDE.md
//   node setup.mjs [--project <dir>] [--gitignore] [--permissions] [--global-rules]   no part given = do all 3 parts
//   --replace-foreign  allow replacing a ~/.claude/CLAUDE.md the user wrote (no CORE_MARK) · not given = that file is not touched
//   --user  write the permission rules into ~/.claude/settings.json so they apply to every project, instead of the project's .claude/settings.local.json
//   --git-policy auto|commit|manual  record how far the agent may commit · push · PR · merge by itself in this project, under the "กติกา" (rules) heading in .claude/superuser/CONTEXT.md
//   node setup.mjs --check [--project <dir>]   check only · anything missing → exit 1
//   node setup.mjs --doctor [--project <dir>]   machine doctor, read-only, runs every check without stopping at the first failure, ends with a table and 1 next step (doctor.mjs)
//   node setup.mjs --trust "<allow line>" [--trust-env "<environment line>"] [--all-projects] [--check]   the owner approves it (the hook asks; workspace-setup step 7): adds the line to autoMode in ~/.claude/settings.json so the auto mode classifier stops refusing that kind of action in later sessions · limited to this project (folder + git remote written into the line) unless --all-projects (trust.mjs)
//   node setup.mjs --self-test · --help
// An unknown flag (for example the typo --chek) → exit 1 and nothing runs · otherwise it would turn into write-everything mode
// Safe to run again · backs up the old file into <project>/.workspace/ before every overwrite (CLAUDE.md is backed up beside the file in ~/.claude/) · unreadable JSON is not touched
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { homedir, tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { runDoctor, formatDoctor } from "./doctor.mjs";
import { addTrust, scopeLine, badLine } from "./trust.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
export const ALLOW = ["Bash(git add:*)", "Bash(git commit:*)", "Bash(git push:*)", "Bash(gh pr:*)", "Bash(git branch -d:*)", "Bash(git worktree remove:*)"];
// git push:* is wide enough to include force push, so it is blocked with deny, which always beats allow
export const DENY = ["Bash(git push --force:*)", "Bash(git push -f:*)", "Bash(git push --force-with-lease:*)"];
const userConfigDir = () => process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude");
export const CORE_MARK = "<!-- sqt-core-rules -->";
const lf = (s) => s.replace(/\r\n/g, "\n");
const stamp = () => new Date().toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-");   // 20261026-142305

// A project that is itself a plugin or marketplace: .claude-plugin is the product, never ignore it
export const isPluginRepo = (project) =>
  ["marketplace.json", "plugin.json"].some((f) => existsSync(join(project, ".claude-plugin", f)));

export function wantedIgnores(project) {
  // .workspace/ is the place for temporary things per the personal rules, and must never go into git in any project (user's order 2026-10-26)
  const old = existsSync(join(project, "_to_delete")) ? ["_to_delete/"] : [];   // its name before 2026-12-31
  return [".claude/", ...(isPluginRepo(project) ? [] : [".claude-plugin/"]), ".workspace/", ...old];
}

function backup(project, file, name) {
  const dir = join(project, ".workspace");
  mkdirSync(dir, { recursive: true });
  const to = join(dir, `${name}-backup-${stamp()}`);
  copyFileSync(file, to);
  return to;
}

function tracked(project, path) {
  try { return execFileSync("git", ["-C", project, "ls-files", path], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim().split("\n").filter(Boolean); }
  catch { return []; }   // not a git repo
}

// 1. .gitignore
export function gitignore(project, write) {
  const file = join(project, ".gitignore");
  const text = existsSync(file) ? lf(readFileSync(file, "utf8")) : "";
  const have = new Set(text.split("\n").map((l) => l.trim()));
  const missing = wantedIgnores(project).filter((p) => !have.has(p) && !have.has(p.replace(/\/$/, "")));
  const out = { missing, notes: [] };
  if (isPluginRepo(project)) out.notes.push(".claude-plugin/ is the plugin or marketplace of this repo, so it is not ignored");
  for (const p of wantedIgnores(project)) {
    const t = tracked(project, p);
    if (t.length) out.notes.push(`${p} has ${t.length} file(s) already committed, which .gitignore does not remove · to remove them from git (local files stay): git rm -r --cached "${p}"`);
  }
  if (write && missing.length) {
    const add = (text && !text.endsWith("\n") ? "\n" : "") + "\n# Claude Code: ตั้งค่าส่วนตัวและไฟล์ทำงานของ agent (workspace-setup)\n" + missing.join("\n") + "\n";
    writeFileSync(file, text + add);
  }
  return out;
}

function readSettings(file) {
  if (!existsSync(file)) return {};
  try { return JSON.parse(readFileSync(file, "utf8")); } catch { return null; }
}

// 2. Permissions so the agent can push, open a PR, merge, and delete a merged branch itself
// A rule already in the user-level file counts as present, no need to add it again in the project
export function permissions(project, write, { user = false, userFile = join(userConfigDir(), "settings.json") } = {}) {
  const file = user ? userFile : join(project, ".claude", "settings.local.json");
  const data = readSettings(file);
  if (data === null) return { file, missing: ALLOW, error: `${file} is not readable JSON — not touched, fix the file first` };
  const list = (d, key) => (Array.isArray(d?.permissions?.[key]) ? d.permissions[key] : []);
  const userData = user ? {} : readSettings(userFile);
  const lack = (key, wanted) => wanted.filter((r) => !list(data, key).includes(r) && !list(userData, key).includes(r));
  const add = { allow: lack("allow", ALLOW), deny: lack("deny", DENY) };
  const missing = [...add.allow, ...add.deny];
  if (write && missing.length) {
    if (existsSync(file)) backup(project, file, user ? "user-settings.json" : "settings.local.json");
    data.permissions = { ...(data.permissions ?? {}), allow: [...list(data, "allow"), ...add.allow], deny: [...list(data, "deny"), ...add.deny] };
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  }
  return { file, missing };
}

// 2.1 Git policy per project · the technical permission exists in every project, but whether the agent may act itself depends on this line
// CLAUDE.md already counts the "กติกา" heading in CONTEXT.md as the user's permission
export const POLICY_MARK = "- **git อัตโนมัติ:**";
export const POLICIES = {
  auto: "commit ใน branch งาน · push · เปิด PR · merge · ลบ branch ได้เอง หลัง CI ผ่านและผู้ตรวจตัวใหม่ให้ผ่าน · ไม่ commit ลง main ตรง",
  commit: "commit ใน branch งานได้เอง · push · PR · merge ถามก่อนทุกครั้ง",
  manual: "ไม่ commit · push · merge เอง ผู้ใช้ review เอง · ใส่ข้อความ commit ที่แนะนำไว้ในคำตอบ",
};

// The hook's guard module is off by default · on when config.json has modules.guard = true
export function guardOff(project) {
  try { return JSON.parse(readFileSync(join(project, ".claude", "superuser", "config.json"), "utf8")).modules?.guard !== true; } catch { return true; }
}

export function gitPolicy(project, value, write, today = new Date().toISOString().slice(0, 10)) {
  const file = join(project, ".claude", "superuser", "CONTEXT.md");
  const raw = existsSync(file) ? readFileSync(file, "utf8") : "";
  const text = lf(raw);
  const line = text.split("\n").find((l) => l.startsWith(POLICY_MARK));
  if (!write || !value) return { file, current: line ?? null };
  if (!POLICIES[value]) return { file, error: `--git-policy must be ${Object.keys(POLICIES).join(" · ")}` };
  const next = `${POLICY_MARK} ${POLICIES[value]} (ผู้ใช้เลือก \`${value}\` ${today})`;
  let out;
  if (line) out = text.replace(line, next);
  else if (/^## กติกา\s*$/m.test(text)) out = text.replace(/^## กติกา\s*$/m, (h) => `${h}\n${next}`);
  else out = `${text}${text && !text.endsWith("\n") ? "\n" : ""}${text ? "\n" : ""}## กติกา\n${next}\n`;
  if (existsSync(file)) backup(project, file, "context-md");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, raw.includes("\r\n") ? out.replace(/\n/g, "\r\n") : out);   // keep the original line endings
  return { file, current: next };
}

// 3. The owner's personal rules · the source is hooks/core-rules.md of the superuser plugin (copy header removed)
export function rulesSource(hooksDir = join(HERE, "..", "..", "..", "..", "..", "hooks")) {
  return lf(readFileSync(join(hooksDir, "core-rules.md"), "utf8")).replace(/^<!-- สำเนาที่ [^\n]*-->\n/, "");
}

// A file without CORE_MARK was written by the user (the hook tells them apart the same way with CORE_MARK) → not touched unless replaceForeign is given
// Back up beside the file, not in the running project's .workspace/, which may be cleared at any time
export function globalRules(project, write, { configDir = userConfigDir(), src = rulesSource(), replaceForeign = false } = {}) {
  const file = join(configDir, "CLAUDE.md");
  const have = existsSync(file) ? lf(readFileSync(file, "utf8")) : null;
  if (have === src) return { missing: [] };
  const foreign = have !== null && !have.includes(CORE_MARK);
  const why = have === null ? "the file does not exist yet" : foreign ? "it is a file not from superuser" : "it is an old version of the rules";
  if (write && foreign && !replaceForeign) return { missing: [file], why, blocked: true };
  if (write) {
    const saved = have === null ? null : `${file}.bak-${stamp()}`;
    if (saved) copyFileSync(file, saved);
    mkdirSync(configDir, { recursive: true });
    writeFileSync(file, src);
    return { missing: [file], why, saved };
  }
  return { missing: [file], why };
}

function selfTest() {
  const t = mkdtempSync(join(tmpdir(), "cps-"));
  const proj = join(t, "proj"), plug = join(t, "plug"), cfg = join(t, "cfg"), hooks = join(t, "hooks");
  for (const d of [proj, plug, cfg, hooks, join(plug, ".claude-plugin")]) mkdirSync(d, { recursive: true });
  writeFileSync(join(plug, ".claude-plugin", "marketplace.json"), "{}");
  writeFileSync(join(proj, ".gitignore"), "node_modules\n");
  writeFileSync(join(hooks, "core-rules.md"), "<!-- สำเนาที่ x -->\n" + CORE_MARK + "\nกฎ\n");
  const ok = [];
  // .gitignore: an ordinary project gets 2 lines · running again adds none · a plugin repo does not ignore .claude-plugin
  gitignore(proj, true); gitignore(proj, true);
  const gi = readFileSync(join(proj, ".gitignore"), "utf8");
  ok.push(["gitignore", gi.startsWith("node_modules\n") && (gi.match(/^\.claude\/$/gm) ?? []).length === 1 && gi.includes(".claude-plugin/") && gi.includes(".workspace/")]);
  gitignore(plug, true);
  const pg = readFileSync(join(plug, ".gitignore"), "utf8");
  ok.push(["plugin repo", pg.includes(".claude/") && pg.includes(".workspace/") && !pg.includes(".claude-plugin/")]);
  ok.push(["the old name is ignored only where it still exists", !gi.includes("_to_delete/") && (mkdirSync(join(plug, "_to_delete")), wantedIgnores(plug).includes("_to_delete/"))]);
  // Permissions: keep the old rules · no duplicates · a backup copy exists · broken JSON is not touched
  mkdirSync(join(proj, ".claude"));
  writeFileSync(join(proj, ".claude", "settings.local.json"), JSON.stringify({ permissions: { allow: ["Bash(ls:*)"] }, x: 1 }));
  const userFile = join(cfg, "settings.json");   // so the machine's real file cannot affect the test result
  permissions(proj, true, { userFile }); permissions(proj, true, { userFile });
  const s = JSON.parse(readFileSync(join(proj, ".claude", "settings.local.json"), "utf8"));
  ok.push(["permissions", s.x === 1 && s.permissions.allow[0] === "Bash(ls:*)" && s.permissions.allow.length === 1 + ALLOW.length && permissions(proj, false, { userFile }).missing.length === 0]);
  // --user: keep the old values in the user file · a new project without its own file counts as complete because the rules are at user level
  writeFileSync(userFile, JSON.stringify({ theme: "dark" }));
  permissions(proj, true, { user: true, userFile });
  const u = JSON.parse(readFileSync(userFile, "utf8"));
  ok.push(["user permissions", u.theme === "dark" && ALLOW.every((r) => u.permissions.allow.includes(r)) && DENY.every((r) => u.permissions.deny.includes(r)) && permissions(join(t, "fresh"), false, { userFile }).missing.length === 0]);
  mkdirSync(join(plug, ".claude"), { recursive: true });
  writeFileSync(join(plug, ".claude", "settings.local.json"), "{ broken");
  const bad = permissions(plug, true, { userFile });
  ok.push(["broken json", Boolean(bad.error) && readFileSync(join(plug, ".claude", "settings.local.json"), "utf8") === "{ broken"]);
  // Personal rules: strip the copy header · back up the old file · running again leaves nothing missing
  writeFileSync(join(cfg, "CLAUDE.md"), "กฎของฉันเอง\n");
  const src = rulesSource(hooks);
  const kept = globalRules(proj, true, { configDir: cfg, src });
  ok.push(["global rules: a file the user wrote is not touched unless ordered", kept.blocked === true && readFileSync(join(cfg, "CLAUDE.md"), "utf8") === "กฎของฉันเอง\n"]);
  const g = globalRules(proj, true, { configDir: cfg, src, replaceForeign: true });
  ok.push(["global rules", src.startsWith(CORE_MARK) && readFileSync(join(cfg, "CLAUDE.md"), "utf8") === src && readFileSync(g.saved, "utf8") === "กฎของฉันเอง\n" && dirname(g.saved) === cfg && globalRules(proj, false, { configDir: cfg, src }).missing.length === 0]);
  writeFileSync(join(cfg, "CLAUDE.md"), CORE_MARK + "\nกฎรุ่นเก่า\n");
  ok.push(["global rules: an old superuser version updates without an extra order", !globalRules(proj, true, { configDir: cfg, src }).blocked && readFileSync(join(cfg, "CLAUDE.md"), "utf8") === src]);
  // A mistyped flag: run the real script with ~/.claude pointed at a test folder · must exit 1 and write nothing
  writeFileSync(join(cfg, "CLAUDE.md"), "กฎของฉันเอง\n");
  const giBefore = readFileSync(join(proj, ".gitignore"), "utf8");
  writeFileSync(join(proj, ".gitignore"), "node_modules\n");
  let code = 0, err = "";
  try { execFileSync(process.execPath, [fileURLToPath(import.meta.url), "--chek", "--project", proj], { env: { ...process.env, CLAUDE_CONFIG_DIR: cfg }, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" }); }
  catch (e) { code = e.status; err = e.stderr; }
  ok.push(["unknown flag: exit 1, writes no file", code === 1 && err.includes("--chek") && err.includes("--check") && readFileSync(join(proj, ".gitignore"), "utf8") === "node_modules\n" && readFileSync(join(cfg, "CLAUDE.md"), "utf8") === "กฎของฉันเอง\n"]);
  ok.push(["flag check", badArgs(["--check", "--project", "x", "--git-policy", "auto", "--user"]).length === 0 && badArgs(["--help"]).length === 0 && badArgs(["--global-rules", "stray"]).join() === "stray"]);
  writeFileSync(join(proj, ".gitignore"), giBefore);
  // Git policy: not chosen → empty · once chosen it can change and stays a single line · a file that already has the rules heading gets the line under it
  const before = gitPolicy(proj, null, false).current;
  gitPolicy(proj, "manual", true, "2026-01-01"); gitPolicy(proj, "auto", true, "2026-01-02");
  const ctx = readFileSync(join(proj, ".claude", "superuser", "CONTEXT.md"), "utf8");
  mkdirSync(join(plug, ".claude", "superuser"), { recursive: true });
  writeFileSync(join(plug, ".claude", "superuser", "CONTEXT.md"), "# งาน\n\n## กติกา\n- ข้อเดิม\n");
  gitPolicy(plug, "commit", true, "2026-01-03");
  const ctx2 = readFileSync(join(plug, ".claude", "superuser", "CONTEXT.md"), "utf8");
  ok.push(["git policy", before === null && ctx.split(POLICY_MARK).length === 2 && ctx.includes("`auto` 2026-01-02") && ctx2.includes(`## กติกา\n${POLICY_MARK}`) && ctx2.includes("- ข้อเดิม") && Boolean(gitPolicy(proj, "yes", true).error)]);
  // --trust: adds once, keeps $defaults and the owner's lines, environment before "### User-specific", backs up, refuses a vague or multi-line line
  const st = join(cfg, "settings.json"), bk = join(proj, ".workspace", "trust");
  writeFileSync(st, JSON.stringify({ model: "x", autoMode: { allow: ["$defaults", "owner line"], environment: ["env a", "### User-specific", "env b"] } }));
  const line = "Read-only checks of this machine (free memory, process list) are allowed";
  const t1 = addTrust(st, { allow: [line], environment: ["**Trusted repo**: github.com/owner/x is the owner's"] }, bk);
  const t2 = addTrust(st, { allow: [line] }, bk);
  const sj = JSON.parse(readFileSync(st, "utf8")).autoMode;
  const dry = addTrust(st, { allow: ["Another routine action the owner approved once"] }, bk, false);
  ok.push(["trust: add once · keep lines · env before User-specific · backup · dry run", t1.added.allow.length === 1 && t2.added.allow.length === 0 && t2.backup === null
    && sj.allow.join("|") === `$defaults|owner line|${line}` && sj.environment.indexOf("### User-specific") === 2 && sj.environment[1].startsWith("**Trusted repo**")
    && existsSync(t1.backup) && JSON.parse(readFileSync(t1.backup, "utf8")).autoMode.allow.length === 2 && dry.added.allow.length === 1 && !JSON.parse(readFileSync(st, "utf8")).autoMode.allow.includes("Another routine action the owner approved once")]);
  ok.push(["trust: refuses short, multi-line or unreadable", Boolean(addTrust(st, { allow: ["all ok"] }, bk).error) && Boolean(addTrust(st, { allow: ["line one is long enough\nline two"] }, bk).error)
    && (writeFileSync(join(cfg, "bad.json"), "{oops"), Boolean(addTrust(join(cfg, "bad.json"), { allow: [line] }, bk).error))]);
  const noEnv = join(cfg, "noenv.json"); writeFileSync(noEnv, JSON.stringify({ autoMode: { allow: ["$defaults"] } }));
  const ne1 = addTrust(noEnv, { allow: [line] }, bk), ne2 = addTrust(noEnv, { environment: ["**Trusted repo**: github.com/owner/y is the owner's"] }, bk);
  ok.push(["trust: --trust alone never creates environment · env line needs an existing list · blanket grant refused", !ne1.error && !("environment" in JSON.parse(readFileSync(noEnv, "utf8")).autoMode)
    && /does not exist yet/.test(ne2.error ?? "") && /blanket/.test(addTrust(st, { allow: ["Any command is allowed everywhere on this machine"] }, bk).error ?? "")
    && Boolean(addTrust(st, { allow: ["ทำอะไรก็ได้ในเครื่องนี้โดยไม่ต้องถามเลยนะ"] }, bk).error)
    && (writeFileSync(join(cfg, "arr.json"), JSON.stringify({ autoMode: { allow: "x" } })), /not a list/.test(addTrust(join(cfg, "arr.json"), { allow: [line] }, bk).error ?? ""))]);
  ok.push(["trust flags", badArgs(["--trust", "a line", "--trust", "b line", "--trust-env", "c line", "--project", "x", "--all-projects"]).length === 0]);
  // Scope: limited to the project by default, named folder + remote, never prefixed twice
  const sc = scopeLine(line, "C:/work/shop", "https://github.com/o/shop.git");
  ok.push(["trust: scoped to the project by default", sc === `Only in the project folder C:/work/shop and its git worktrees (git remote https://github.com/o/shop.git): ${line}`
    && scopeLine(sc, "C:/other") === sc && scopeLine(line, "C:/work/notes").endsWith(`worktrees: ${line}`) && !badLine(sc)
    && !scopeLine(line, "C:/w", "https://me:ghp_secret123@github.com/o/x.git").includes("ghp_secret123")
    && !scopeLine(line, "C:/w", "https://u:pa/ss@host.example/o/x.git").includes("pa/ss") && scopeLine(line, "C:/w", "git@github.com:o/x.git").includes("git@github.com:o/x.git")]);
  rmSync(t, { recursive: true, force: true });
  for (const [name, pass] of ok) console.log(`  ${pass ? "pass" : "FAIL"} ${name}`);
  const n = ok.filter(([, p]) => p).length;
  console.log(`\nself-test ${n}/${ok.length} passed`);
  process.exit(n === ok.length ? 0 : 1);
}

// Known flags · a flag followed by a value skips that value
const FLAGS = ["--project", "--gitignore", "--permissions", "--global-rules", "--git-policy", "--user", "--check", "--doctor", "--replace-foreign", "--trust", "--trust-env", "--all-projects", "--self-test", "--help"];
const TAKES_VALUE = ["--project", "--git-policy", "--trust", "--trust-env"];
export function badArgs(args) {
  const bad = [];
  for (let i = 0; i < args.length; i++) {
    if (!FLAGS.includes(args[i])) bad.push(args[i]);
    else if (TAKES_VALUE.includes(args[i]) && args[i + 1] && !args[i + 1].startsWith("--")) i++;
  }
  return bad;
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("/setup.mjs")) {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) selfTest();
  const bad = badArgs(args);
  if (bad.length || args.includes("--help")) {
    if (bad.length) console.error(`Unknown: ${bad.join(" ")} · nothing was run, fix the spelling and run again`);
    console.error(`Valid flags: ${FLAGS.join(" ")}\nUsage is at the top of the file ${fileURLToPath(import.meta.url)} · to check only, use --check`);
    process.exit(bad.length ? 1 : 0);
  }
  const at = args.indexOf("--project");
  const project = resolve(at >= 0 ? args[at + 1] : process.cwd());
  if (args.includes("--doctor")) {
    // Rows from the old --check (read-only) appended to the machine doctor's table
    const gap = (name, missing, error) => ({ name, status: error || missing.length ? "warn" : "ok", detail: error || (missing.length ? `missing ${missing.join(" · ")}` : "complete"), fix: `node setup.mjs --${name === ".gitignore" ? "gitignore" : "permissions"} --project "${project}"` });
    const gi = gitignore(project, false), pm = permissions(project, false);
    const r = runDoctor({ project, extra: [gap(".gitignore", gi.missing), gap("merge permissions", pm.missing, pm.error)] });
    console.log(formatDoctor(r));
    process.exit(r.failed ? 1 : 0);
  }
  if (args.includes("--trust") || args.includes("--trust-env")) {
    const vals = (flag) => args.flatMap((a, i) => (a === flag && args[i + 1] && !args[i + 1].startsWith("--") ? [args[i + 1]] : []));
    const raw = vals("--trust"), environment = vals("--trust-env");
    if (!raw.length && !environment.length) { console.error('trust: put the line in quotes after the flag, e.g. --trust "Read-only checks of this machine are allowed"'); process.exit(1); }
    // --trust lines are limited to this project unless --all-projects: the main folder (a worktree points back to it) and its git remote
    // --trust-env lines state facts (which repo or host is the owner's) and stay as written · a submodule or separate gitdir names its own git folder's parent (known limit)
    const git = (...a) => { try { return execFileSync("git", ["-C", project, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } };
    const common = git("rev-parse", "--path-format=absolute", "--git-common-dir");
    const home = common ? dirname(common) : project;
    const allow = args.includes("--all-projects") ? raw : raw.map((l) => scopeLine(l, home, git("remote", "get-url", "origin")));
    const settings = join(userConfigDir(), "settings.json");
    const r = addTrust(settings, { allow, environment }, join(home, ".workspace", `${new Date().toISOString().slice(0, 10)}-trust`), !args.includes("--check"));
    if (r.error) { console.error(`trust: ${r.error}`); process.exit(1); }
    for (const l of r.added.allow) console.log(`  + allow: ${l}`);
    for (const l of r.added.environment) console.log(`  + environment: ${l}`);
    const n = r.added.allow.length + r.added.environment.length;
    console.log(!n ? "trust: every line is already there, nothing changed" : args.includes("--check") ? `trust: would add ${n} line(s) to ${settings} · nothing changed (--check)` : `trust: added ${n} line(s) to autoMode in ${settings} · backup ${r.backup ?? "(there was no file)"} · new sessions use it`);
    process.exit(0);
  }
  const check = args.includes("--check");
  const picked = ["--gitignore", "--permissions", "--global-rules", "--git-policy"].filter((f) => args.includes(f));
  const run = (f) => picked.length === 0 || picked.includes(f);
  let gaps = 0, blocked = false;
  if (run("--gitignore")) {
    const r = gitignore(project, !check);
    gaps += r.missing.length;
    console.log(`.gitignore: ${r.missing.length ? (check ? "missing " : "added ") + r.missing.join(" · ") : "complete"}`);
    for (const n of r.notes) console.log(`  note: ${n}`);
  }
  if (run("--permissions")) {
    const r = permissions(project, !check, { user: args.includes("--user") });
    if (r.error) { console.log(`permissions: ${r.error}`); gaps++; }
    else { gaps += r.missing.length; console.log(`permissions (${r.file}): ${r.missing.length ? (check ? "missing " : "added ") + r.missing.join(" · ") : "complete"}`); }
  }
  if (run("--global-rules")) {
    const r = globalRules(project, !check, { replaceForeign: args.includes("--replace-foreign") });
    gaps += r.missing.length;
    if (r.blocked) { blocked = true; console.log(`personal rules (~/.claude/CLAUDE.md): not touched because ${r.why} · first move the rules you wrote into ~/.claude/superuser-style.md, then run again with --replace-foreign`); }
    else console.log(`personal rules (~/.claude/CLAUDE.md): ${r.missing.length ? `${check ? "must install" : "installed"} (${r.why})${r.saved ? ` · old file backed up at ${r.saved}` : ""}` : "already the latest version"}`);
  }
  if (run("--git-policy")) {
    const i = args.indexOf("--git-policy");
    const value = i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : null;
    const r = gitPolicy(project, value, !check && Boolean(value));
    if (r.error) { console.log(`git policy: ${r.error}`); gaps++; }
    // Not chosen is advice, not counted as missing · otherwise --check fails every project that was never asked
    else if (!r.current) {
      // The user's default in ~/.claude/superuser-style.md applies to every project that has not chosen, so no need to ask
      const stylePath = join(userConfigDir(), "superuser-style.md");
      const style = existsSync(stylePath) ? readFileSync(stylePath, "utf8").match(/\*\*git อัตโนมัติ:\s*`?(auto|commit|manual)`?\*\*/)?.[1] : null;
      console.log(style
        ? `git policy: this project has not chosen yet · use the default ${style} from ~/.claude/superuser-style.md · run --git-policy ${style} without asking`
        : `git policy: not chosen yet · decide it yourself without asking (workspace-setup step 6: read the repo, 3-agent vote), run --git-policy ${Object.keys(POLICIES).join("|")}, then list it under ตัดสินใจเอง`);
    }
    else {
      console.log(`git policy (${r.file}): ${r.current.slice(POLICY_MARK.length).trim()}`);
      // Policy auto or commit lets the agent run git itself · the guard gate (off by default) blocks force push · reset --hard · rebase, so recommend turning it on alongside, never turn it on by itself
      if (guardOff(project)) console.log(`guard gate: still off · turn it on in .claude/superuser/config.json {"modules": {"guard": true}} (denies force push · reset --hard and asks before rebase · npm publish)`);
    }
  }
  if (!check && run("--permissions")) console.log("\nThe permission rules and personal rules take effect in a new session · reopen Claude Code or start a new session");
  process.exit((check && gaps) || blocked ? 1 : 0);
}
