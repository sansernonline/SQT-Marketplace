#!/usr/bin/env node
// Compare the screen-text files of 2 languages (e.g. th.json and en.json) per ../SKILL.md section 4
// Checks: duplicate key in one file · missing key · extra key · placeholders in each key must have the same names and count · on any fault exit 1
//   node i18n-pair-check.mjs th.json en.json
//   node i18n-pair-check.mjs --self-test
// Nested objects flatten to a.b.c · arrays to a.0 · known placeholders: {name} {{name}} %s %d %1$s :name
import { readFileSync } from "node:fs";

// Order matters: {{name}} must match before {name} · ICU `{count, plural, ...}` counts as {count} · %d followed by a letter (50%discount) does not count
const PLACEHOLDERS = [/\{\{\s*([\w.]+)\s*\}\}/g, /(?<!\{)\{\s*([A-Za-z_][\w.]*)\s*[,}]/g, /%(?:\d+\$)?[sdif@](?![A-Za-z])/g, /(?<![\w:/]):([A-Za-z_]\w*)/g];

export function flatten(value, prefix = "", out = {}) {
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  } else out[prefix] = value;
  return out;
}

export function placeholders(text) {
  if (typeof text !== "string") return [];
  let rest = text;
  const found = [];
  for (const re of PLACEHOLDERS) {
    rest = rest.replace(re, (m, name) => { found.push(name !== undefined && !m.startsWith("%") ? (m.startsWith(":") ? `:${name}` : `{${name}}`) : m); return " "; });
  }
  return found.sort();
}

// JSON.parse silently keeps the last duplicate key, so the first translation is lost unseen · scan the raw text for duplicate keys in one object and return them as a.b.c
export function duplicateKeys(text) {
  const tokens = text.match(/"(?:[^"\\]|\\.)*"|[{}[\]:,]/g) ?? [];
  const stack = [], dups = [];
  let key = null;
  tokens.forEach((t, i) => {
    const top = stack.at(-1);
    if (t === "{" || t === "[") stack.push({ obj: t === "{", keys: new Set(), index: 0, path: top ? [...top.path, top.obj ? key : top.index] : [] });
    else if (t === "}" || t === "]") stack.pop();
    else if (t === ",") { if (top && !top.obj) top.index++; }
    else if (t !== ":" && top?.obj && tokens[i + 1] === ":") {
      key = JSON.parse(t);
      if (top.keys.has(key)) dups.push([...top.path, key].join("."));
      top.keys.add(key);
    }
  });
  return dups;
}

export function compare(a, b, names = ["file 1", "file 2"]) {
  const fa = flatten(a), fb = flatten(b);
  const problems = [];
  for (const k of Object.keys(fa)) if (!(k in fb)) problems.push(`${k}: in ${names[0]} but missing in ${names[1]} · add the translation`);
  for (const k of Object.keys(fb)) if (!(k in fa)) problems.push(`${k}: in ${names[1]} but missing in ${names[0]} · add the translation or delete the unused key`);
  for (const k of Object.keys(fa)) {
    if (!(k in fb)) continue;
    const pa = placeholders(fa[k]).join(" "), pb = placeholders(fb[k]).join(" ");
    if (pa !== pb) problems.push(`${k}: placeholders do not match · ${names[0]} [${pa}] · ${names[1]} [${pb}] · use the same names and count`);
  }
  return problems;
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./i18n-pair-check.test.mjs").then((t) => t.selfTest());
  const files = argv.filter((a) => !a.startsWith("--"));
  if (files.length !== 2) return fail("Usage: node i18n-pair-check.mjs <th.json> <en.json> | --self-test");
  let data, texts;
  try { texts = files.map((f) => readFileSync(f, "utf8").replace(/^\uFEFF/, "")); data = texts.map((t) => JSON.parse(t)); } catch (e) { return fail(`Cannot read JSON: ${e.message} · check the file is valid JSON`); }
  const problems = [...texts.flatMap((t, i) => duplicateKeys(t).map((k) => `${k}: duplicate key in ${files[i]} · JSON keeps only the last, the first translation is lost · delete the unused one`)), ...compare(data[0], data[1], files)];
  if (!problems.length) return console.log(`ผ่าน · ${Object.keys(flatten(data[0])).length} keys match`);
  fail(`ไม่ผ่าน ${problems.length} problems\n${problems.map((p) => `- ${p}`).join("\n")}`);
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("i18n-pair-check.mjs")) main(process.argv.slice(2));
