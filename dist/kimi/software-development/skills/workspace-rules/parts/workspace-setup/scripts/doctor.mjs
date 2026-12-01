// Machine doctor: check only, writes no file, fixes nothing · every check runs even if an earlier one fails (a check that cannot run shows skip, it does not stop)
// Usage: node setup.mjs --doctor [--project <dir>]  or  node doctor.mjs [--project <dir>]
// Idea (mechanism only, all text and code written here): databricks-agent-skills (under its own license) · commands/doctor.md · see 2026-11-10
import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = resolve(HERE, "..", "..", "..", "..", "..");
const CORE_MARK = "<!-- sqt-core-rules -->";
const HOUR = 3600 * 1000;

const readJson = (f) => JSON.parse(readFileSync(f, "utf8"));
const row = (name, status, detail, fix = "") => ({ name, status, detail, fix });

// Each check takes ctx and returns one row, or throws an error, which runDoctor turns into a fail row for that check
export const CHECKS = [
  ["Node", () => {
    const major = Number(process.versions.node.split(".")[0]);
    return major >= 18 ? row("Node", "ok", `v${process.versions.node}`) : row("Node", "fail", `v${process.versions.node} is too old`, "install Node 18 or later");
  }],
  ["plugin superuser", ({ home, pluginRoot }) => {
    const mine = readJson(join(pluginRoot, ".claude-plugin", "plugin.json")).version;
    const file = join(home, ".claude", "plugins", "installed_plugins.json");
    if (!existsSync(file)) return row("plugin superuser", "skip", `${file} not found (running from the repo source is fine, counted as not installed)`, "to use it in every project: claude plugin install superuser@sqt-marketplace");
    const list = Object.entries(readJson(file).plugins ?? {}).filter(([k]) => k.startsWith("superuser@")).flatMap(([, v]) => v);
    if (!list.length) return row("plugin superuser", "warn", "not installed yet", "claude plugin install superuser@sqt-marketplace");
    const versions = list.map((p) => p.version);
    return versions.includes(mine)
      ? row("plugin superuser", "ok", `installed ${versions.join(" · ")} matches the source ${mine}`)
      : row("plugin superuser", "warn", `installed ${versions.join(" · ")} but the source is ${mine}`, "claude plugin update superuser@sqt-marketplace, then open a new session");
  }],
  ["hook", ({ pluginRoot }) => {
    const events = readJson(join(pluginRoot, "hooks", "hooks.json")).hooks ?? {};
    const scripts = new Set();
    for (const groups of Object.values(events)) for (const g of groups) for (const h of g.hooks ?? []) {
      const m = /hooks\/([\w.-]+\.mjs)/.exec(h.command ?? "");
      if (m) scripts.add(m[1]);
    }
    if (!scripts.size) return row("hook", "fail", "hooks.json has no command that points to a script", "check hooks/hooks.json");
    const bad = [];
    for (const s of scripts) {
      const f = join(pluginRoot, "hooks", s);
      if (!existsSync(f)) { bad.push(`${s} is missing`); continue; }
      try { execFileSync(process.execPath, ["--check", f], { stdio: "ignore" }); } catch { bad.push(`${s} has a syntax error`); }
    }
    return bad.length
      ? row("hook", "fail", bad.join(" · "), "repair or reinstall the plugin")
      : row("hook", "ok", `${Object.keys(events).length} event · ${scripts.size} scripts pass node --check`);
  }],
  ["hook has run", ({ home, project }) => {
    // The one evidence readable without running a hook: the latest log file (a hook writes a log only when the log module is on, so this is information, not an error)
    const dirs = [join(project, ".claude", "superuser", "log"), join(home, ".claude", "superuser", "log")].filter(existsSync);
    const times = dirs.flatMap((d) => readdirSync(d).map((f) => statSync(join(d, f)).mtimeMs));
    if (!times.length) return row("hook has run", "skip", "no log file yet (the log module is off or has never written)");
    const age = Math.round((Date.now() - Math.max(...times)) / HOUR);
    const stale = age > 24 * 14;
    return row("hook has run", stale ? "warn" : "ok", `latest log ${age} hours ago`, stale ? "open a new session and see whether the hook sends the message about which skill to open" : "");
  }],
  ["project config", ({ project }) => {
    const f = join(project, ".claude", "superuser", "config.json");
    if (!existsSync(f)) return row("project config", "ok", "no file, defaults are used");
    const c = readJson(f);
    return row("project config", "ok", `readable · modules: ${Object.keys(c.modules ?? {}).join(", ") || "not set"}`);
  }],
  ["user settings.json", ({ home }) => {
    const f = join(home, ".claude", "settings.json");
    if (!existsSync(f)) return row("user settings.json", "skip", "no file");
    readJson(f);
    return row("user settings.json", "ok", "readable JSON");
  }],
  ["personal rules", ({ home }) => {
    const f = join(home, ".claude", "CLAUDE.md");
    if (!existsSync(f)) return row("personal rules", "warn", "no ~/.claude/CLAUDE.md", "node setup.mjs --global-rules (the user runs it)");
    return readFileSync(f, "utf8").includes(CORE_MARK)
      ? row("personal rules", "ok", "these are the superuser rules")
      : row("personal rules", "skip", "a file the user wrote, not from superuser");
  }],
  ["quota files", ({ home }) => {
    const dir = join(home, ".claude", "superuser");
    const accFile = join(dir, "accounts.json");
    if (!existsSync(accFile)) return row("quota files", "skip", "no accounts.json (the quota gate does not run, which is normal if you do not use several accounts)");
    const acc = readJson(accFile);
    if (!Array.isArray(acc.accounts)) return row("quota files", "fail", "accounts.json must have accounts as a list", "fix it per the accounts.json template");
    const notes = [];
    for (const a of acc.accounts) {
      const f = join(dir, "quota", `${String(a.name).replace(/[^\w.-]/g, "_")}.json`);
      if (!existsSync(f)) { notes.push(`${a.name}: no quota file`); continue; }
      const age = Date.now() - statSync(f).mtimeMs;
      if (age > HOUR) notes.push(`${a.name}: data is ${Math.round(age / HOUR)} h old (over 1 h the gate does not check)`);
    }
    return notes.length
      ? row("quota files", "warn", notes.join(" · "), "check that the status line that records the quota runs in that account")
      : row("quota files", "ok", `${acc.accounts.length} accounts, every quota file is fresh`);
  }],
];

export function runDoctor({ home = homedir(), project = process.cwd(), pluginRoot = PLUGIN_ROOT, extra = [] } = {}) {
  const ctx = { home, project, pluginRoot };
  const rows = CHECKS.map(([name, fn]) => {
    try { return fn(ctx); } catch (e) { return row(name, "fail", `check failed: ${String(e.message).split("\n")[0]}`, "fix the file this message points to, then run --doctor again"); }
  });
  rows.push(...extra);
  const worst = rows.find((r) => r.status === "fail") ?? rows.find((r) => r.status === "warn");
  return { rows, next: worst ? `${worst.name}: ${worst.fix || worst.detail}` : "nothing to fix", failed: rows.some((r) => r.status === "fail") };
}

export function formatDoctor({ rows, next }) {
  const mark = { ok: "pass", warn: "warn", fail: "FAIL", skip: "skip" };
  const lines = ["| Check | Result | Detail |", "|---|---|---|", ...rows.map((r) => `| ${r.name} | ${mark[r.status]} | ${r.detail.replace(/\|/g, "/")} |`)];
  return `${lines.join("\n")}\n\nNext step: ${next}`;
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("/doctor.mjs")) {
  const at = process.argv.indexOf("--project");
  const r = runDoctor({ project: resolve(at >= 0 ? process.argv[at + 1] : process.cwd()) });
  console.log(formatDoctor(r));
  process.exit(r.failed ? 1 : 0);
}
