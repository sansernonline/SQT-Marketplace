#!/usr/bin/env node
// UserPromptSubmit hook placed in a plugin copy by eval-router.mjs as <copy>/eval-router/route.mjs.
// It sits beside a copy of superuser's hooks folder, so the import below resolves only there.
// Usage (from hooks.json): node route.mjs <plugin>   · the prompt arrives as JSON on stdin
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { routeSkills, routerNotice } from "./hooks/superuser-hook.mjs";
import { ownSkills, readRouter, skillDirs } from "./eval-router-lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const plugin = process.argv[2];
const dirs = skillDirs(join(HERE, ".."));
const hasSkill = (name) => dirs.some((d) => existsSync(join(d, name, "SKILL.md")));

let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch { /* no prompt → no notice */ }
const skills = ownSkills(routeSkills(input.prompt ?? "", readRouter(HERE)), plugin, hasSkill);
const notice = routerNotice(skills);
if (notice) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: notice } }));
