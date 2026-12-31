#!/usr/bin/env node
// The project root must hold no temporary files (../SKILL.md · the central rules section "ไฟล์และ git", files and git) · lists root items outside the allowed list, then exit 1
//   node root-check.mjs [root folder]            default = the current folder
//   node root-check.mjs . --allow README.md,LICENSE  add names this project exempts (declared in the project README)
//   node root-check.mjs --self-test
// Moves and deletes nothing · for what it finds: if the agent made it, move it into .workspace/; if unsure, ask the user
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { basename, join, resolve } from "node:path";

// The list per the central rules: ref docs mockup assets qa .workspace .claude (_to_delete = the old name of .workspace) + the code folder · agent instruction files may sit in the root
const ALLOWED = ["ref", "docs", "mockup", "assets", "qa", ".workspace", "_to_delete", ".claude", "CLAUDE.md", "AGENTS.md"];

// The code folder is named like the project, lowercase, separated by - : "Lumio - Light Meter" → "lumio-light-meter"
export const codeFolderName = (dir) => basename(resolve(dir)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Simple .gitignore: only patterns with no / in the middle · supports * and ? · does not support ! (counts as not excluded)
export function gitignoreMatchers(dir) {
  const file = join(dir, ".gitignore");
  if (!existsSync(file)) return [];
  return readFileSync(file, "utf8").split(/\r?\n/).map((l) => l.trim().replace(/^\//, "").replace(/\/$/, ""))
    .filter((p) => p && !p.startsWith("#") && !p.startsWith("!") && !p.includes("/"))
    .map((p) => new RegExp(`^${p.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".")}$`));
}

export function strays(dir, extra = []) {
  const allowed = new Set([...ALLOWED, codeFolderName(dir), ...extra]);
  const ignored = gitignoreMatchers(dir);
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith(".") || e.name === ".cache") // a dotfile belongs to a tool (.git .gitignore .github) · .cache must not be used as a temporary place
    .filter((e) => !allowed.has(e.name) && !ignored.some((re) => re.test(e.name)))
    .map((e) => (e.isDirectory() ? `${e.name}/` : e.name));
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./root-check.test.mjs").then((t) => t.selfTest());
  const i = argv.indexOf("--allow");
  const extra = i >= 0 ? (argv[i + 1] ?? "").split(",").filter(Boolean) : [];
  const dir = argv.find((a, n) => !a.startsWith("--") && n !== i + 1) ?? ".";
  if (!existsSync(dir)) return fail(`Folder ${dir} not found · give the project root path`);
  const found = strays(dir, extra);
  if (!found.length) return console.log(`pass · the root of ${resolve(dir)} has nothing outside the list`);
  fail(`the root has ${found.length} item(s) outside the allowed list (accepted code folder: ${codeFolderName(dir)}/)\n${found.map((f) => `- ${f}`).join("\n")}\ntemporary items → move into .workspace/ · items the project means to keep there → --allow <name> and declare them in the README`);
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("root-check.mjs")) main(process.argv.slice(2));
