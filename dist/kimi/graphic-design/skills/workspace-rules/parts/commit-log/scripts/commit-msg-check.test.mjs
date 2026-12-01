// --self-test: commit messages with a known result, 1 rule per case · runs as `node commit-msg-check.test.mjs` and as `node commit-msg-check.mjs --self-test`
import assert from "node:assert/strict";
import { check } from "./commit-msg-check.mjs";

const passes = (msg) => assert.deepEqual(check(msg), [], `should pass: ${msg}`);
const breaks = (msg, word) => assert.ok(check(msg).some((b) => b.includes(word)), `should break on "${word}": ${msg} → ${check(msg).join(" | ")}`);

const CASES = {
  "Thai with scope passes": () => passes("feat(auth): เพิ่มล็อกอินด้วย LINE"),
  "English without scope passes": () => passes("chore: update npm packages"),
  "breaking with footer passes": () => passes("feat(api)!: drop v1 endpoints\n\nBREAKING CHANGE: v1 ถูกลบ"),
  "body and co-author footer pass": () => passes("fix(stock): เบิกของเท่ากับที่เหลือพอดีได้แล้ว\n\nเดิมเทียบด้วย < แทน <=\n\nCo-Authored-By: A <a@b.c>"),
  "a long revert is allowed": () => passes("revert: feat(auth): add user authentication with LINE and Google and Facebook"),
  "a merge written by git is skipped": () => passes("Merge pull request #45 from x/y"),
  "type not in the list": () => breaks("feature(auth): add login", "type"),
  "no type": () => breaks("แก้ล็อกอิน", "wrong shape"),
  "scope misc": () => breaks("fix(misc): tidy things", "misc"),
  "subject 51–72 passes (target 50, cap 72)": () => passes(`docs: ${"ก".repeat(60)}`),
  "subject over 72": () => breaks(`docs: ${"ก".repeat(73)}`, "over 72"),
  "Thai with tone marks, 72 visible characters at most": () => passes(`docs: ${"กี่".repeat(36)}`),
  "final period": () => breaks("fix(login): resolve timeout.", "period"),
  "starts with a capital": () => breaks("feat(auth): Add login", "lowercase"),
  "past tense": () => breaks("feat(auth): added login", "imperative"),
  "need is not a past tense": () => passes("docs: need list for setup"),
  "WIP": () => breaks("feat(auth): WIP login", "banned"),
  "fix bug": () => breaks("fix: fix bug", "banned"),
  "list of file names": () => breaks("fix: items.js and stock.js", "list of file names"),
  "no blank line before the body": () => breaks("fix(a): b\nเหตุผล", "blank line"),
  "body longer than 5 bullets": () => breaks("fix(a): b\n\n- A\n- B\n- C\n- D\n- E\n- F", "over 5"),
  "the fix(sql) example passes": () => passes("fix(sql): validate start time in SumTallySheetByHours\n\n- Clean bad SumStartTime / RequireTime values to empty string\n- Use TRY_CONVERT for start time, default to 08:00\n- Guard SumPeriadHrs <= 0 to prevent an endless loop"),
  "an indented continuation line is not a bullet": () => passes("fix(a): b\n\n- A\n  continued\n- B\n- C\n- D\n- E"),
  "body bullet starts lowercase": () => breaks("fix(a): b\n\n- clean bad values", "capitalized"),
  "body bullet ends with a period": () => breaks("fix(a): b\n\n- Clean bad values.", "period"),
  "a bullet starting with a lowercase tool name passes": () => passes("fix(a): b\n\n- npm audit runs in CI\n- iOS build signs again\n- e2e suite covers login"),
  "a long footer is not counted as wide": () => passes(`fix(a): b\n\nCo-Authored-By: ${"x".repeat(40)} <${"y".repeat(40)}@example.com>`),
  "a Thai body bullet passes": () => passes("fix(a): b\n\n- ล้างค่าที่ผิดเป็นค่าว่าง"),
  "body wider than 72": () => breaks(`fix(a): b\n\n${"x".repeat(73)}`, "72"),
  "! without a footer passes (footer is optional)": () => passes("feat(api)!: drop v1"),
  "a Revert written by git is skipped": () => passes("Revert \"feat(auth): add login with LINE and Google and Facebook accounts\"\n\nThis reverts commit abc1234."),
  "red and shared are not past tense": () => { passes("fix(ui): red border on error"); passes("refactor: shared config for tests"); },
};

export function selfTest() {
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n  ${e.message}`); }
  }
  console.log(`self-test ${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1]?.endsWith("commit-msg-check.test.mjs")) selfTest();
