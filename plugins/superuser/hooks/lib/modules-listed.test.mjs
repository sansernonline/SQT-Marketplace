// 5.8.0 shipped auto_clean with its switch missing from the template, so nobody could see how to turn it off
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { MODULE_DEFAULT } from "./util.mjs";

const read = (path) => readFileSync(new URL(`../../skills/superuser/${path}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const guide = read("references/modules.md");
const inTable = [...guide.matchAll(/^\| \*\*[a-z_]+\*\* \| `([a-z_]+)`/gm)].map((m) => m[1]);
const switches = [...new Set([...Object.keys(MODULE_DEFAULT), ...inTable])].sort();
const listed = (json) => Object.keys(JSON.parse(json).modules).sort();

test("every module switch is in the config template", () => {
  assert.deepEqual(switches.filter((key) => !listed(read("templates/config.json")).includes(key)), []);
});

test("every module switch is in the sample in modules.md, with the same value as the template", () => {
  const sample = guide.match(/```json\n([\s\S]*?)```/)[1];
  assert.deepEqual(JSON.parse(sample).modules, JSON.parse(read("templates/config.json")).modules);
});
