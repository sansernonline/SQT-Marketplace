#!/usr/bin/env node
// Check a commit message against the mechanical rules in ../SKILL.md sections 3–5 · names each rule broken, then exit 1
//   node commit-msg-check.mjs "feat(auth): เพิ่มล็อกอินด้วย LINE"
//   node commit-msg-check.mjs --file .git/COMMIT_EDITMSG
//   node commit-msg-check.mjs --self-test
// Judgment calls (does the subject tell the reader the effect · chore used for a feature · secrets) still need eyes
import { readFileSync } from "node:fs";

export const TYPES = ["feat", "fix", "docs", "style", "refactor", "test", "chore", "perf", "ci", "build", "revert"];
const SUBJECT_MAX = 72; // guide.md "Message rules" · target 50, cap 72 · counted as characters seen on screen (Thai vowels and tone marks merge with the consonant)
const BODY_WIDTH = 72; // SKILL.md section 4 · the width at which git log fits the screen
const BODY_LINES = 5; // guide.md "Message rules" · body is bullets, at most 5 (an indented continuation line does not count)
const HEADER = /^([a-z]+)(?:\(([^)]*)\))?(!)?: (.+)$/;
const BANNED = [/\bwip\b/i, /\bfinal\b/i, /แก้นิดหน่อย/, /^(update code|fix bugs?|bug ?fix(es)?)$/i]; // SKILL.md section 5
const FILE_NAME = /\b[\w.-]+\.(m?js|ts|tsx|py|cs|java|go|php|rb|sql|json|ya?ml|html|css|md)\b/g;
const NOT_PAST = new Set(["need", "embed", "seed", "feed", "speed", "shed", "proceed", "exceed", "succeed", "red", "bed", "shared"]); // ends in ed but is not the past tense of a command (shared = adjective, as in shared config)
const LOWER_NAMES = new Set(["npm", "pnpm", "yarn", "git", "gh", "pip", "uv", "node", "deno", "bun", "docker", "kubectl", "curl", "dotnet", "go"]); // tool names that are always lowercase
const FOOTER = /^([\w-]+: |[\w-]+ #|BREAKING CHANGE: )/;

const graphemes = (s) => [...new Intl.Segmenter("th", { granularity: "grapheme" }).segment(s)].length;

export function check(message) {
  const lines = message.replace(/\r/g, "").replace(/\n+$/, "").split("\n").filter((l) => !l.startsWith("#"));
  const header = lines[0]?.trim() ?? "";
  if (!header) return ["empty message · the first line must be <type>(<scope>): <subject>"];
  if (/^Merge (pull request|branch|remote-tracking branch) /.test(header) || /^Revert ".+"$/.test(header)) return []; // git writes merge and revert messages itself, not the agent
  const broken = [];
  const m = header.match(HEADER);
  if (!m) return [`first line has the wrong shape · must be <type>(<scope>): <subject>, for example fix(stock): เบิกของที่เหลือพอดีได้ · got "${header}"`];
  const [, type, scope, , subject] = m; // ! after the type is enough to say something broke · the BREAKING CHANGE: footer is optional per Conventional Commits
  if (!TYPES.includes(type)) broken.push(`type "${type}" is not in the list · use ${TYPES.join(" ")}`);
  if (scope !== undefined && !scope.trim()) broken.push("empty scope · give a module name, or drop the parentheses");
  if (/^misc$/i.test(scope ?? "")) broken.push("scope must not be misc · use a module or feature name such as auth report stock");
  if (type !== "revert" && graphemes(subject) > SUBJECT_MAX) broken.push(`subject is ${graphemes(subject)} characters, over ${SUBJECT_MAX} · cut words, move the reason to the body`);
  if (/[.。]$/.test(subject)) broken.push("subject ends with a period · remove the final period");
  const first = subject.split(/\s/)[0];
  if (/^[A-Z][a-z]+$/.test(first)) broken.push(`English subject starts lowercase · "${first}" → "${first.toLowerCase()}"`);
  if (/^[a-z]+ed$/i.test(first) && !NOT_PAST.has(first.toLowerCase())) broken.push(`English subject uses the imperative · "${first}" → present form, for example added → add`);
  if (BANNED.some((re) => re.test(subject))) broken.push("banned wording (WIP · final · update code · fix bug · แก้นิดหน่อย) · say what changed for the reader");
  if ((subject.match(FILE_NAME) ?? []).length >= 2) broken.push("subject is a list of file names · the diff already shows that, say what changed");
  const rest = lines.slice(1);
  if (rest.length && rest[0].trim()) broken.push("leave 1 blank line between the first line and the body");
  const body = rest.filter((l) => l.trim() && !FOOTER.test(l) && !/^\s/.test(l));
  for (const b of body.filter((l) => /^[-*] /.test(l))) {
    const word = b.slice(2).split(/\s/)[0];
    if (/^[a-z]+$/.test(word) && !LOWER_NAMES.has(word)) broken.push(`body bullet must start with a capitalized verb · "${word}" → "${word[0].toUpperCase()}${word.slice(1)}"`);
    if (/[.。]$/.test(b)) broken.push(`body bullet ends with a period · remove it: "${b}"`);
  }
  if (body.length > BODY_LINES) broken.push(`body has ${body.length} bullets, over ${BODY_LINES} · keep only the reasons`);
  const wide = rest.filter((l) => graphemes(l) > BODY_WIDTH && !/https?:\/\//.test(l) && !FOOTER.test(l)); // a trailer cannot be wrapped
  if (wide.length) broken.push(`body has ${wide.length} lines wider than ${BODY_WIDTH} characters · wrap them`);
  return broken;
}

function main(argv) {
  if (argv.includes("--self-test")) return import("./commit-msg-check.test.mjs").then((t) => t.selfTest());
  const i = argv.indexOf("--file");
  let message;
  try { message = i >= 0 ? readFileSync(argv[i + 1], "utf8") : argv.find((a) => !a.startsWith("--")); } catch (e) { return fail(`Cannot read ${argv[i + 1]}: ${e.message}`); }
  if (message === undefined) return fail('Usage: node commit-msg-check.mjs "<message>" | --file <file> | --self-test');
  const broken = check(message);
  if (!broken.length) return console.log("pass");
  fail(`FAIL ${broken.length} issue(s)\n${broken.map((b) => `- ${b}`).join("\n")}`);
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

if (process.argv[1]?.endsWith("commit-msg-check.mjs")) main(process.argv.slice(2));
