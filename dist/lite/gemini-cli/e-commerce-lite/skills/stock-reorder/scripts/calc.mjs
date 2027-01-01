#!/usr/bin/env node
// calc.mjs — lets a small model run a calculator with key=value words instead of writing a JSON file
//   node calc.mjs capital=200000 entry=20 stop=19
//   node calc.mjs debts.0.name=card debts.0.balance=15000 debts.1.name=loan ...     a number in the key = place in a list
// calc.json beside this file says which script runs and the values it fills in. Edit scripts/sync/lite-calc.mjs, not the copies in plugins-lite/ or dist/.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const NUMBER = /^-?(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$/;
const UNSAFE = new Set(["__proto__", "constructor", "prototype"]);

function valueOf(name, text, textFields) {
  if (textFields.includes(name)) return text;
  if (text === "true" || text === "false") return text === "true";
  return NUMBER.test(text) ? Number(text.replaceAll(",", "")) : text;
}

// A pattern in fields: # = place in a list, * = any name. A wrong name must stop here, or the calculator ignores it and prints a wrong number
const PLACE = /^(0|[1-9]\d*)$/;
const fits = (name, fields, place) => fields.some((field) => {
  const want = field.split("."), given = name.split(".");
  return want.length === given.length && want.every((part, i) => part === given[i] || part === "*" || (part === "#" && place.test(given[i])));
});
function checkName(name, fields) {
  if (fits(name, fields, PLACE)) return;
  if (fits(name, fields, /./)) throw new Error(`"${name}": use a number for the place in the list, such as 0 or 1, not a name`);
  throw new Error(`"${name}" is not a field here. Fields: ${fields.join(" ").replaceAll("#", "0")}`);
}

// Catches a value in the wrong unit, which would print a wrong number: 0.05 for 5%, years for months. 0 is a real value, so it passes min.
// A minus counts by its size, so max also stops -1000.
// min = { field pattern: [lowest, what to write instead] } · max = { field pattern: highest, or [highest, what to write instead] }
function checkRange(name, value, min, max) {
  for (const [field, [low, hint]] of Object.entries(min)) if (fits(name, [field], PLACE) && value > 0 && value < low) throw new Error(`${name} ${value} is under ${low}. ${hint}`);
  for (const [field, limit] of Object.entries(max)) {
    const [top, hint = `Use ${top} or less`] = [limit].flat();
    if (fits(name, [field], PLACE) && Math.abs(value) > top) throw new Error(`${name} ${value} is over ${top}. ${hint}`);
  }
}

// Rules that need the finished input:
//   anyOf = { list: [fields] }: each row has at least one of them, or a rule row does nothing
//   known = { field pattern: [field patterns] }: a name used in one place exists in the other, or its row is ignored
//   minAlone = { field: { low, with, hint } }: the lowest value, checked only when every field in "with" is missing or 0
//   alone = [field patterns]: "total" in this group already holds the other names, so both together count twice
//   ratios = [{ of, by, low, high, hint }]: of ÷ by (each multiplied together) can be true, so a wrong unit stops
const valuesAt = (spot, [part, ...rest]) => {
  if (part === undefined) return [spot];
  if (part === "*") return Object.keys(spot ?? {});
  return part === "#" ? (spot ?? []).filter(Boolean).flatMap((row) => valuesAt(row, rest)) : valuesAt(spot?.[part], rest);
};
function checkWhole(built, { anyOf = {}, known = {}, minAlone = {}, alone = [], ratios = [] }) {
  for (const field of alone) for (const group of valuesAt(built, field.split("."))) if (group && "total" in group && Object.keys(group).length > 1) throw new Error(`${field.replaceAll("#", "0")}: use total, or one name for each fee, not both`);
  for (const [name, { low, with: others, hint }] of Object.entries(minAlone)) if (built[name] > 0 && built[name] < low && !others.some((other) => valuesAt(built, other.split(".")).some((n) => n > 0))) throw new Error(`${name} ${built[name]} is under ${low}. ${hint}`);
  for (const [list, names] of Object.entries(anyOf)) for (const row of built[list] ?? []) if (!names.some((name) => name in row)) throw new Error(`Each ${list} row needs ${names.join(" or ")}`);
  for (const [field, sources] of Object.entries(known)) {
    const names = sources.flatMap((source) => valuesAt(built, source.split(".")));
    for (const name of valuesAt(built, field.split("."))) if (!names.includes(name)) throw new Error(`${field.replaceAll("#", "0")}: "${name ?? ""}" is not in ${sources.join(" or ").replaceAll("#", "0")}. Use the same name in both`);
  }
  const product = (names) => names.reduce((total, name) => total * built[name], 1);
  for (const { of, by, low, high, hint } of ratios) {
    const size = Math.abs(product(of) / product(by));
    if (size > 0 && (size < low || size > high)) throw new Error(`${of.join(" × ")} ÷ ${by.join(" × ")} is ${size}, which cannot be right. ${hint}`);
  }
}

// "sso=false" or "sso=ไม่มี": the user has none of it, which is the same as leaving its fields out
const NONE = new Set(["false", "no", "none", "0", "ไม่มี"]);
const saysNone = (name, given, fields = []) => NONE.has(given.toLowerCase()) && !fits(name, fields, PLACE) && fields.some((field) => field.startsWith(`${name}.`));

// derive = { word: { to, times, per } }: the model writes what the user said (a month's pay, a fee before VAT) and the sum is done here, not by the model.
// Result = value × times × (the fields in per added together). # and * in "to" take the same place as in the word.
function applyDerived(built, seen, derive, min, max) {
  const source = new Map();
  for (const [word, { to, times = 1, per }] of Object.entries(derive)) for (const name of seen.keys()) if (fits(name, [word], PLACE)) {
    const given = name.split("."), path = to.split(".").map((part, i) => part === "#" || part === "*" ? given[i] : part), target = path.join(".");
    const other = seen.has(target) ? target : source.get(target);
    if (other) throw new Error(`Use ${name} or ${other}, not both`);
    source.set(target, name);
    const holder = given.slice(0, -1).reduce((spot, part) => spot[part], built), value = holder[given.at(-1)];
    if (typeof value !== "number") throw new Error(`${name} must be a number, not ${value}`);
    const result = Number((value * times * (per ? per.reduce((sum, field) => sum + (built[field] ?? 0), 0) : 1)).toFixed(6));
    checkRange(target, result, min, max);
    delete holder[given.at(-1)];
    const last = path.pop();
    path.reduce((spot, part) => spot[part] ??= {}, built)[last] = result;
  }
}

export function buildInput(words, { input = {}, each = {}, lists = {}, text = [], numbers = [], fields, below = {}, min = {}, max = {}, oneOf = {}, derive = {}, ...whole }) {
  const built = structuredClone(input), seen = new Map();
  // A name typed with spaces and no quotes arrives in pieces: join them back to the name
  const joined = words.reduce((list, word) => {
    const name = list.at(-1)?.split("=")[0].split(".").at(-1);
    if (!word.includes("=") && fields && fits(word, fields, PLACE)) throw new Error(`"${word}" needs = and a value, with no space: ${word}=...`);
    return !word.includes("=") && text.includes(name) ? [...list.slice(0, -1), `${list.at(-1)} ${word}`] : [...list, word];
  }, []);
  for (const word of joined) {
    const at = word.indexOf("=");
    if (at < 1) throw new Error(`"${word}" is not key=value`);
    const name = word.slice(0, at), path = name.split(".");
    if (path.some((part) => UNSAFE.has(part))) throw new Error(`"${name}" is not a field name`);
    const given = word.slice(at + 1).trim();
    if (saysNone(name, given, fields)) continue;
    if (fields) checkName(name, fields);
    if (!given) continue; // "sector=" means the user did not give it
    // The same value twice is harmless, except in a list row, where it may be a second row that would be lost
    if (seen.has(name) && (seen.get(name) !== given || path.some((part) => PLACE.test(part)))) throw new Error(`"${name}" is given twice. Give it once. A second row uses the next number, such as 1`);
    seen.set(name, given);
    const last = path.pop();
    let spot = built;
    path.forEach((part, i) => {
      spot = spot[part] ??= /^\d+$/.test(path[i + 1] ?? last) ? [] : {};
      if (typeof spot !== "object") throw new Error(`"${word}": ${part} already holds one value`);
    });
    spot[last] = valueOf(last, given, text);
    if (fits(name, numbers, PLACE) && typeof spot[last] !== "number") throw new Error(`${name} must be a number, not ${given}`);
    checkRange(name, spot[last], min, max);
  }
  applyDerived(built, seen, derive, min, max);
  // One word that holds a whole list: lists = { word: [list, field] }. results=2,-1x3 becomes 4 rows
  for (const [name, [list, field]] of Object.entries(lists)) if (name in built) {
    if (built[list]) throw new Error(`Use ${name} or ${list}, not both`);
    built[list] = String(built[name]).split(/[\s,]+/).filter(Boolean).flatMap((item) => {
      const [, value, times = 1] = /^([+-]?(?:0|[1-9]\d*)(?:\.\d+)?)R?(?:x([1-9]\d{0,2}))?$/i.exec(item) ?? [];
      if (!value) throw new Error(`${name}: "${item}" is not a number such as -1 or 1.5x7`);
      checkRange(`${list}.0.${field}`, Number(value), min, max);
      return Array.from({ length: Number(times) }, () => ({ [field]: Number(value) }));
    });
    delete built[name];
  }
  // Rows counted from 1 leave a hole at 0
  for (const [name, row] of Object.entries(each)) built[name] = (built[name] ?? []).filter(Boolean).map((given) => ({ ...row, ...given }));
  for (const [low, high] of Object.entries(below)) if (built[low] >= built[high]) throw new Error(`${low} ${built[low]} must be lower than ${high} ${built[high]}`);
  for (const [name, allowed] of Object.entries(oneOf)) if (name in built && !allowed.includes(built[name])) throw new Error(`${name} must be ${allowed.join(" or ")}, not ${built[name]}`);
  checkWhole(built, whole);
  return built;
}

function main(words) {
  const config = JSON.parse(readFileSync(here("calc.json"), "utf8"));
  const folder = mkdtempSync(join(tmpdir(), "lite-calc-"));
  try {
    const file = join(folder, "input.json");
    const input = buildInput(words, config);
    // Values the calculator takes on its command line, not in the file
    const flags = Object.entries(config.flags ?? {}).filter(([name]) => name in input).flatMap(([name, flag]) => [flag, String(input[name])]);
    for (const name of Object.keys(config.flags ?? {})) delete input[name];
    writeFileSync(file, JSON.stringify(input));
    const run = spawnSync(process.execPath, [here(config.script), ...(config.args ?? []), file, ...flags], { encoding: "utf8" });
    process.stdout.write(run.stdout);
    if (run.status === 0) return 0;
    throw new Error(run.stderr.trim() || "the calculator stopped without a message");
  } catch (e) {
    console.error(`${e.message}\nFix the values and run again. Example: node calc.mjs ${config.example}`);
    return 1;
  } finally { rmSync(folder, { recursive: true, force: true }); }
}

if (process.argv[1]?.endsWith("calc.mjs")) process.exitCode = main(process.argv.slice(2));
