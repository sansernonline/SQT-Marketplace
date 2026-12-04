import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { ownSkills, addRouter } from "./eval-router.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const SUPERUSER_HOOKS = join(ROOT, "plugins", "superuser", "hooks");

function fakeCopy(skills) {
  const copy = mkdtempSync(join(tmpdir(), "eval-router-"));
  for (const s of skills) { mkdirSync(join(copy, "skills", s), { recursive: true }); writeFileSync(join(copy, "skills", s, "SKILL.md"), "---\nname: x\n---\n"); }
  return copy;
}
const runHook = (copy, plugin, prompt) =>
  spawnSync(process.execPath, [join(copy, "eval-router", "route.mjs"), plugin], { input: JSON.stringify({ prompt }), encoding: "utf8", timeout: 15000 });

test("keeps only skills of the plugin under test that exist in the copy", () => {
  const routed = ["stack-flutter", "software-development:security-audit", "superuser:human-writing", "human-writing", "graphic-design:video-editing", "stack-flutter"];
  const has = (n) => ["stack-flutter", "security-audit"].includes(n);
  assert.deepEqual(ownSkills(routed, "software-development", has), ["software-development:stack-flutter", "software-development:security-audit"]);
});

test("superuser:superuser from the multistep signal becomes the branch's own superuser when the copy has one", () => {
  const routed = ["superuser:superuser", "superuser:human-writing", "line-oa"];
  assert.deepEqual(ownSkills(routed, "e-commerce", (n) => ["superuser", "line-oa"].includes(n)), ["e-commerce:superuser", "e-commerce:line-oa"]);
  assert.deepEqual(ownSkills(routed, "e-commerce", (n) => n === "line-oa"), ["e-commerce:line-oa"]);
});

test("the copied hook names the plugin's own skill for a matching prompt and stays quiet otherwise", () => {
  const copy = fakeCopy(["stack-flutter"]);
  assert.equal(addRouter(copy, "software-development", SUPERUSER_HOOKS), true);
  assert.match(readFileSync(join(copy, "hooks", "hooks.json"), "utf8"), /eval-router\/route\.mjs\\?" software-development/);
  const hit = runHook(copy, "software-development", "แก้ widget Flutter ในไฟล์ lib/main.dart ให้ใช้ Riverpod");
  assert.equal(hit.status, 0, hit.stderr);
  const ctx = JSON.parse(hit.stdout).hookSpecificOutput.additionalContext;
  assert.match(ctx, /`software-development:stack-flutter`/);
  assert.doesNotMatch(ctx, /superuser:/);
  const miss = runHook(copy, "software-development", "สวัสดีครับ วันนี้อากาศดีไหม");
  assert.equal(miss.status, 0, miss.stderr);
  assert.equal(miss.stdout, "");
});

test("a skill in a folder plugin.json declares (principles/) is named too, not only skills/", () => {
  const copy = mkdtempSync(join(tmpdir(), "eval-router-"));
  mkdirSync(join(copy, ".claude-plugin"), { recursive: true });
  writeFileSync(join(copy, ".claude-plugin", "plugin.json"), JSON.stringify({ name: "graphic-design", skills: ["./skills/", "./principles/"] }));
  mkdirSync(join(copy, "principles", "design-principles"), { recursive: true });
  writeFileSync(join(copy, "principles", "design-principles", "SKILL.md"), "---\nname: x\n---\n");
  assert.equal(addRouter(copy, "graphic-design", SUPERUSER_HOOKS), true);
  const hit = runHook(copy, "graphic-design", "ทำพอดแคสต์ อยากได้เสียงนำรายการให้คนจำช่องได้");
  assert.equal(hit.status, 0, hit.stderr);
  assert.match(JSON.parse(hit.stdout).hookSpecificOutput.additionalContext, /`graphic-design:design-principles`/);
});

test("superuser itself and a plugin with its own hooks are left alone", () => {
  assert.equal(addRouter(fakeCopy([]), "superuser", SUPERUSER_HOOKS), false);
  const copy = fakeCopy([]);
  mkdirSync(join(copy, "hooks"));
  writeFileSync(join(copy, "hooks", "hooks.json"), "{}");
  assert.equal(addRouter(copy, "graphic-design", SUPERUSER_HOOKS), false);
  assert.equal(readFileSync(join(copy, "hooks", "hooks.json"), "utf8"), "{}");
});
