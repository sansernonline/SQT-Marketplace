// Eval-only skill router for a branch plugin run alone.
// `claude plugin eval` loads one plugin, so a branch plugin runs without superuser and without the
// UserPromptSubmit router that names its skills in real use: stack-flutter, design-direction-lookup and
// security-audit were opened 0/2 in the with-plugin arm (RESULTS software-development 2026-12-02).
// addRouter() copies superuser's hooks folder into the plugin copy and adds a hook that runs only the
// router, keeping skills of the plugin under test (the copy has no superuser skills to open).
import { cpSync, mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DIR = "eval-router";

/** Skill folders the plugin declares in plugin.json `skills` (a path or a list), else ./skills/.
 *  PR #215 added ./principles/; a router that looked only in skills/ dropped every principles skill (2026-12-03). */
export function skillDirs(pluginRoot) {
  let declared;
  try { declared = JSON.parse(readFileSync(join(pluginRoot, ".claude-plugin", "plugin.json"), "utf8")).skills; } catch { /* no manifest: default */ }
  const list = Array.isArray(declared) ? declared : declared ? [declared] : ["./skills/"];
  return list.map((d) => join(pluginRoot, d));
}

/** Router skill names that belong to `plugin` and exist in the copy, as `plugin:skill`.
 *  The multistep signal names `superuser:superuser`; in real use its notice says branches use `<branch>:superuser`,
 *  so a branch run alone maps it to its own superuser (dropping it opened no superuser in 7 branch cases · eval 2026-12-04). */
export function ownSkills(routed, plugin, hasSkill) {
  const out = routed.flatMap((s) => {
    let [owner, name] = s.includes(":") ? s.split(":") : [plugin, s];
    if (owner === "superuser" && name === "superuser") owner = plugin;
    return owner === plugin && hasSkill(name) ? [`${plugin}:${name}`] : [];
  });
  return [...new Set(out)];
}

/** Adds the router hook to a plugin copy. A plugin that already has hooks is left alone. */
export function addRouter(copy, plugin, superuserHooks) {
  const hooksJson = join(copy, "hooks", "hooks.json");
  if (plugin === "superuser" || existsSync(hooksJson)) return false;
  const root = join(copy, DIR);
  cpSync(superuserHooks, join(root, "hooks"), { recursive: true });
  // superuser-hook.mjs lists ../skills on import and imports these from there; nothing else is needed
  const scripts = ["handoff/parts/parallel-split-and-merge/scripts/quota.mjs", "handoff/scripts/redact.mjs", "workspace-rules/parts/temp-file-discipline/scripts/work-folder.mjs"];
  for (const script of scripts) cpSync(join(superuserHooks, "..", "skills", script), join(root, "skills", script));
  cpSync(join(HERE, "eval-router-hook.mjs"), join(root, "route.mjs"));
  cpSync(join(HERE, "eval-router.mjs"), join(root, "eval-router-lib.mjs"));
  mkdirSync(dirname(hooksJson), { recursive: true });
  const command = `node "\${CLAUDE_PLUGIN_ROOT}/${DIR}/route.mjs" ${plugin}`;
  writeFileSync(hooksJson, JSON.stringify({ hooks: { UserPromptSubmit: [{ hooks: [{ type: "command", command, timeout: 10 }] }] } }, null, 2));
  return true;
}

export const readRouter = (root) => JSON.parse(readFileSync(join(root, "hooks", "skill-router.json"), "utf8"));
