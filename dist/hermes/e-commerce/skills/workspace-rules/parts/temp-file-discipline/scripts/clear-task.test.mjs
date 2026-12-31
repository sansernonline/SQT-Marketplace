// --self-test: fake projects and a fake system temp folder in os.tmpdir(), removed at the end · runs as `node clear-task.test.mjs` and as `node clear-task.mjs --self-test`
import { snapshot, start } from "./processes.mjs";
import assert from "node:assert/strict";
import { spawnSync, execSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync, symlinkSync, realpathSync, lstatSync, renameSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { planClear, clear } from "./clear-task.mjs";
import { mayRemain } from "./task-folders.mjs";

const NAME = "2026-12-01-demo", own = `.workspace/${NAME}`;
const WINDOWS = process.platform === "win32";
let box, count = 0; // box/Temp plays the system temp folder
const put = (p, text = "x") => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, text); return p; };
const temp = (...parts) => join(box, "Temp", `t${++count}`, ...parts);
const cli = (root, ...flags) => spawnSync(process.execPath, [fileURLToPath(new URL("./clear-task.mjs", import.meta.url)), root, NAME, ...flags], { encoding: "utf8" });
const has = (root, ...paths) => paths.map((p) => existsSync(join(root, p)));
const setTemp = (dir) => { for (const k of ["TMPDIR", "TEMP", "TMP"]) process.env[k] = dir; };

function project(files, { paths, context } = {}) {
  const root = temp("proj");
  [`${own}/a.log`, ...files].forEach((f) => put(join(root, f)));
  if (paths) put(join(root, own, "paths.txt"), Array.isArray(paths) ? paths.join("\n") : paths);
  if (context) put(join(root, ".claude/superuser/CONTEXT.md"), context);
  return root;
}
const setPaths = (root, ...lines) => put(join(root, own, "paths.txt"), lines.join("\n"));
const plan = (root, name = NAME) => planClear(root, name);
const run = (root) => { const r = plan(root); assert.equal(r.error, undefined); assert.deepEqual(clear(r.remove), []); return r; };
const refused = (r, why) => { assert.match(r.error ?? "not refused", why); assert.deepEqual(r.remove, []); };
// Enough for git to accept the folder as a repository, and as a worktree of it: one git cannot read counts as holding committed work
function gitFolder(dir, id) {
  for (const sub of ["objects", "refs"]) mkdirSync(join(dir, sub), { recursive: true });
  put(join(dir, "HEAD"), "ref: refs/heads/main\n");
  put(join(dir, "worktrees", id, "HEAD"), `ref: refs/heads/${id}\n`);
  put(join(dir, "worktrees", id, "commondir"), "../..\n");
}
// Makes root a git worktree of main, the way git records it on both sides
function worktree(main, root, id = "w") {
  gitFolder(join(main, ".git"), id);
  put(join(main, ".git/worktrees", id, "gitdir"), `${join(root, ".git")}\n`);
  put(join(root, ".git"), `gitdir: ${join(main, ".git", "worktrees", id)}\n`);
  return root;
}
const other = (files = []) => { const root = project(files); rmSync(join(root, own), { recursive: true }); return root; }; // a project without the task folder
function link(target, at) {
  mkdirSync(dirname(at), { recursive: true });
  try { symlinkSync(target, at, "junction"); return true; } catch { console.log("  (skipped: this machine cannot create links)"); return false; }
}

const CASES = {
  "a task folder with files in git is refused, under both names": () => {
    for (const home of [".workspace", "_to_delete"]) {
      const root = temp("proj");
      put(join(root, home, NAME, "a.log"));
      for (const args of [["init"], ["add", "-f", `${home}/${NAME}/a.log`]]) assert.equal(spawnSync("git", ["-C", root, ...args]).status, 0);
      refused(plan(root), /git tracks files in it/);
    }
  },
  "a closed task: its folder goes, other tasks and work files stay"() {
    const root = project([".workspace/2026-12-02-other/b.log", "docs/report.md"], { context: `- 2026-12-02 · เสร็จ ${own}/` });
    assert.deepEqual(clear(planClear(root, NAME).remove), []);
    assert.deepEqual(has(root, own, ".workspace/2026-12-02-other/b.log", "docs/report.md"), [false, true, true]);
  },
  "a task from before 2026-12-31 is cleared where it is, and nothing else goes"() {
    const old = `_to_delete/${NAME}`, root = project([`${old}/b.log`, "_to_delete/2026-12-02-other/c.log"], { context: `- 2026-12-02 · เสร็จ ${old}/` });
    refused(plan(root), /in \.workspace\/ and in _to_delete\//);
    assert.deepEqual(has(root, own, old), [true, true]);
    rmSync(join(root, own), { recursive: true });
    run(root);
    assert.deepEqual(has(root, old, "_to_delete/2026-12-02-other/c.log", ".workspace"), [false, true, true]);
  },
  "the other folder name in a tracker line, another worktree or another task's list still protects"() {
    refused(plan(project([], { context: `- 2026-12-02 · ทำอยู่ · _to_delete/${NAME}/notes.md` })), /still shows/);
    const main = project([]);
    put(join(worktree(main, other()), "_to_delete", NAME, "x"));
    refused(plan(main), /another worktree/);
    const shared = temp("shared"), root = project([], { paths: [`temp ${dirname(put(join(shared, "raw.csv")))}`] });
    put(join(root, "_to_delete/2026-12-05-other/paths.txt"), `keep ${shared}`);
    run(root);
    assert.ok(existsSync(join(shared, "raw.csv")));
  },
  "planning alone deletes nothing"() {
    const root = project([]);
    plan(root);
    assert.ok(existsSync(join(root, own, "a.log")));
  },
  "an undated name, .. and a missing folder are refused"() {
    const root = project([".workspace/superuser-lock/x", "docs/a.md"]);
    for (const n of ["superuser-lock", "../docs", "2026-12-09-none"]) assert.ok(plan(root, n).error, n);
  },

  // 1 · paths.txt
  "paths.txt: a BOM, a colon, quotes, backticks and Thai names are read"() {
    const root = project(["งาน/ผล 1.csv", "b.csv", "c.csv", "d.csv"], { paths: "\uFEFFkeep: \"งาน/ผล 1.csv\"\r\nKEEP `b.csv`\n# note\n\nkeep 'c.csv'\nkeep:d.csv" });
    assert.deepEqual(plan(root).keep, ["งาน/ผล 1.csv", "b.csv", "c.csv", "d.csv"].map((p) => join(root, p)));
  },
  "paths.txt in UTF-16 is refused"() {
    const root = project([]);
    for (const text of ["\uFEFFkeep a.log\r\n", "keep a.log\r\n"]) {
      writeFileSync(join(root, own, "paths.txt"), text, "utf16le");
      refused(plan(root), /not UTF-8/);
    }
  },
  "unreadable lines and a keep path not found stop the run and are all listed"() {
    const root = project([], { paths: ["no-label.txt", "- keep a.log", 'temp ""', "keep figs/none.png", "temp ../gone"] });
    refused(plan(root), /no-label\.txt[\s\S]*- keep a\.log[\s\S]*temp ""[\s\S]*figs\/none\.png/);
    assert.doesNotMatch(plan(root).error, /gone/);
  },
  "Windows: /c/x and /tmp/x are mapped, C:x is refused"() {
    if (!WINDOWS) return;
    const root = project([`${own}/figs/f.png`]), out = temp("out"), file = put(join(out, "x"));
    const bash = (p) => p.replace(/^([a-z]):/i, (_, d) => `/${d.toLowerCase()}`).replaceAll("\\", "/");
    setPaths(root, `keep ${bash(join(root, own, "figs"))}`, `temp /tmp/${bash(out.slice(tmpdir().length + 1))}`);
    run(root);
    assert.deepEqual([existsSync(file), ...has(root, `${own}/figs/f.png`)], [false, true]);
    setPaths(root, "temp C:x");
    refused(plan(root), /C:x/);
  },

  // 2 · comparing paths, links, keep
  "keep/ and backup/ stay in any letter case, the rest goes"() {
    const root = project([`${own}/Keep/raw.json`, `${own}/BACKUP/user.docx`, `${own}/logs/a.log`]);
    run(root);
    assert.deepEqual(has(root, `${own}/Keep/raw.json`, `${own}/BACKUP/user.docx`, `${own}/logs`), [true, true, false]);
  },
  "keep wins over a temp line around, equal to or inside it"() {
    const root = project([`${own}/figs/f.png`]), out = temp("out"), file = put(join(out, "sub", "result.csv"));
    for (const [t, k] of [[out, file], [file, file], [file, out]]) {
      setPaths(root, `temp ${t}`, `keep ${k}`, `keep ${own}/figs/f.png`);
      assert.ok(run(root).keep.includes(t));
      assert.deepEqual([existsSync(file), ...has(root, `${own}/figs/f.png`)], [true, true]);
    }
    assert.deepEqual(has(root, `${own}/a.log`), [false]);
  },
  "Windows: keep in another letter case or as an 8.3 name"() {
    if (!WINDOWS) return;
    const root = project([`${own}/a long folder name/f.png`]), dir = join(root, own, "a long folder name");
    const short = execSync(`for %I in ("${dir}") do @echo %~sI`).toString().trim(); // the same name when 8.3 names are off
    for (const k of [dir.toUpperCase(), short]) {
      setPaths(root, `keep ${k}`);
      assert.ok(!plan(root).remove.some((p) => p === dir || p === join(root, own)), k);
    }
  },
  "keep through a link in the middle of the path"() {
    const root = project([`${own}/figs/f.png`]), alias = temp("alias");
    if (!link(root, alias)) return;
    setPaths(root, `keep ${join(alias, own, "figs/f.png")}`);
    run(root);
    assert.deepEqual(has(root, `${own}/figs/f.png`), [true]);
  },
  "keep on a link protects the link and its target"() {
    const root = project([`${own}/figs/f.png`]), at = join(root, own, "to-figs");
    if (!link(join(root, own, "figs"), at)) return;
    setPaths(root, `keep ${own}/to-figs`);
    run(root);
    assert.deepEqual(has(root, `${own}/figs/f.png`, `${own}/to-figs/f.png`, `${own}/a.log`), [true, true, false]);
  },
  "links go, their targets stay: a temp path, one deep in a temp folder, one deep in the task folder"() {
    const root = project(["docs/report.md"]), out = temp("out"), docs = join(root, "docs"), file = put(temp("other", "x"));
    if (![join(out, "deep", "l"), join(root, own, "deep", "l")].every((l) => link(docs, l)) || !link(dirname(file), join(out, "..", "lnk"))) return;
    setPaths(root, `temp ${out}`, `temp ${join(out, "..", "lnk")}`);
    run(root);
    assert.deepEqual([existsSync(file), existsSync(out), ...has(root, "docs/report.md", own)], [true, false, true, false]);
    assert.throws(() => lstatSync(join(out, "..", "lnk")));
  },

  // 3 · repositories
  "a worktree, a clone or a bare repository at any depth is by hand"() {
    const bare = ["HEAD", "objects/x", "refs/x"], out = temp("out");
    const root = project([`${own}/a/wt/.git`, `${own}/b/clone/.git/HEAD`, ...bare.map((f) => `${own}/c/${f}`), `${own}/logs/x`]);
    put(join(out, "deep", ".git"));
    setPaths(root, `temp ${out}`, `temp ${join(out, "deep")}`);
    const r = run(root);
    assert.deepEqual(r.byHand, [out, join(out, "deep"), ...["a", "b", "c"].map((d) => join(root, own, d))]);
    assert.deepEqual([existsSync(join(out, "deep", ".git")), ...has(root, `${own}/a/wt/.git`, `${own}/logs`)], [true, true, false]);
  },
  "a task folder that is itself a repository: all of it is by hand"() {
    for (const files of [[".git"], ["HEAD", "objects/x", "refs/x"]]) assert.deepEqual(plan(project(files.map((f) => `${own}/${f}`))).remove, []);
  },

  // 4 · status and folder name
  "a line with an open word refuses, also when it stands in the heading or the parent bullet"() {
    const X = `${own}/`, tail = (s) => `- 2026-12-23 10:00 · เสร็จ ขั้น 1 · ${X} · ${s}`, row = `| R1 หน้า login ขั้น 1 จาก 3 | เสร็จ | ${X} |\n`;
    for (const context of [
      `- 2026-12-02 · ทำอยู่ ${X}`, `- 2026-12-02 · ทำอยู่ · .workspace\\${NAME}\\`, tail("ต่อไป: ขั้น 2"), tail("รออนุมัติ"), tail("ติด|"),
      `${row}- **ค้างอยู่:** ขั้น 2\n  - ไฟล์ ${X}`, `## ทำอยู่\n- หน้า login · ${X}`, `- 2026-12-22 10:00 · ทำอยู่ ขั้น 2 · ${X}\n- 2026-12-23 10:00 · จด log · ${X}`,
    ]) refused(plan(project([], { context })), /still shows/);
  },
  "wider words are marked for the reader; ordinary words are not, and neither refuses"() {
    const marked = (s) => { const r = plan(project([], { context: `- 2026-12-23 · เสร็จ · ${s} · ${own}/` })); assert.equal(r.error, undefined, s); return r.cited.some(mayRemain); };
    for (const s of ["ค้าง ขั้น 2", "เหลือขั้น 2", "ต่อไป ขั้น 2", "กำลังทำขั้น 2", "รอ merge", "ยังไม่ merge", "TODO ขั้น 2", "ชิ้นที่ยังเปิด T2", "รับโดย: claude/x"]) assert.equal(marked(s), true, s);
    for (const s of ["ปรับการออกแบบหน้า login", "การอัปเดต plugin", "แก้อะไรอีก 2 จุด", "แล้วเหรอ", "หน้า Next.js", "รองรับ Windows", "กรอกฟอร์ม"]) assert.equal(marked(s), false, s);
  },
  "a line that may mean work remains refuses, whatever another line says"() {
    const X = `${own}/`, done = `- 2026-12-23 10:00 · เสร็จ ขั้น 1 จาก 3 · ${X}`;
    for (const context of [
      `${done}\n| 1 | หน้า login | ทำอยู่ | ${X} |`, `${done}\n- ทำอยู่: ขั้น 2 ใช้ไฟล์ใน ${X}`,
      `- 2026-12-23 10:00 · เสร็จ ขั้น 1 · ${X} · ต่อไป: ขั้น 2`, `- 2026-12-23 · ทำอยู่ ขั้น 2 · ${X}\n- 2026-12-23 09:00 · เสร็จ ขั้น 1 · ${X}`,
    ]) refused(planClear(project([], { context }), NAME), /still shows/);
    assert.equal(planClear(project([], { context: `- 2026-12-23 09:00 · ทำอยู่ ${X}\n${done}` }), NAME).error, undefined, "closed later the same day");
  },
  "an open word in HISTORY.md refuses when no other tracker line cites the task"() {
    const root = project([]);
    put(join(root, ".claude/superuser/HISTORY.md"), `| 2026-12-02 | ทำอยู่ | ${own}/ |`);
    refused(planClear(root, NAME), /still shows/);
  },
  "another task's keep line protects a shared temp path"() {
    const shared = temp("shared"), root = project([], { paths: [`temp ${shared}`] });
    put(join(shared, "raw.csv"));
    put(join(root, ".workspace/2026-12-05-other/paths.txt"), `keep ${join(shared, "raw.csv")}\nno label`);
    run(root);
    assert.ok(existsSync(join(shared, "raw.csv")));
  },
  "another task's list: its temp path stays, and an unreadable list puts outside paths by hand"() {
    for (const [text, enc, byHand] of [["temp", "utf8", 0], ["- keep", "utf8", 1], ["keep", "utf16le", 1]]) {
      const shared = temp("shared"), root = project([], { paths: [`temp ${shared}`] });
      put(join(shared, "raw.csv"));
      const list = put(join(root, ".workspace/2026-12-05-other/paths.txt"));
      writeFileSync(list, `\uFEFF${text} ${shared}`, enc);
      assert.equal(run(root).byHand.length, byHand, text);
      assert.ok(existsSync(join(shared, "raw.csv")), text);
    }
  },
  "in a git worktree the main folder's other tasks protect their paths too"() {
    const main = other(), shared = temp("shared"), root = project([], { paths: [`temp ${shared}`] });
    put(join(shared, "raw.csv"));
    put(join(main, ".workspace/2026-12-05-other/paths.txt"), `keep ${shared}`);
    worktree(main, root);
    run(root);
    assert.ok(existsSync(join(shared, "raw.csv")));
  },
  "in a git worktree the main folder's tracker counts too"() {
    const main = temp("main"), root = project([]);
    put(join(root, ".git"), `gitdir: ${join(main, ".git", "worktrees", "w")}\n`);
    refused(plan(root), /git cannot read this repository/);
    gitFolder(join(main, ".git"), "w");
    const tracker = put(join(main, ".claude/superuser/CONTEXT.md"), `- 2026-12-02 · ทำอยู่ ${own}/`);
    refused(plan(root), /open/);
    put(tracker, `- 2026-12-02 · เสร็จ ${own}/`);
    assert.equal(planClear(root, NAME).error, undefined);
  },
  "the paths of tasks in every other worktree are protected, from the main folder and from a sibling"() {
    for (const word of ["keep", "temp"]) for (const from of ["main", "sibling"]) {
      const shared = temp("shared"), main = from === "main" ? project([]) : other(), root = from === "main" ? main : worktree(main, project([]), "s");
      put(join(shared, "raw.csv"));
      setPaths(root, `temp ${shared}`);
      put(join(worktree(main, other()), ".workspace/2026-12-05-other/paths.txt"), `${word} ${shared}`);
      run(root);
      assert.ok(existsSync(join(shared, "raw.csv")), `${word} from ${from}`);
    }
  },
  "a temp path that holds another worktree's temp path keeps what is inside it and this task's list"() {
    const big = temp("big"), main = other(), root = worktree(main, project([], { paths: [`temp ${big}`, `temp ${join(big, "out")}`] }));
    put(join(big, "clone/.git/HEAD"));
    put(join(big, "out/x"));
    put(join(worktree(main, other(), "s"), ".workspace/2026-12-05-other/paths.txt"), `temp ${join(big, "clone")}`);
    run(root);
    assert.deepEqual([existsSync(join(big, "out/x")), ...has(root, `${own}/paths.txt`, `${own}/a.log`)], [true, true, false]);
  },
  "a temp path another worktree's task keeps a file in leaves this task's list as the record"() {
    const main = other(), root = worktree(main, project([])), beside = join(dirname(root), "proj2");
    setPaths(root, `temp ${beside}`);
    put(join(worktree(main, other(), "s"), ".workspace/2026-12-05-other/paths.txt"), `keep ${put(join(beside, "r.md"))}`);
    run(root);
    assert.deepEqual([existsSync(join(beside, "r.md")), ...has(root, `${own}/paths.txt`)], [true, true]);
  },
  "worktrees of a bare repository see each other's paths"() {
    const shared = temp("shared"), repo = temp("repo.git"), root = project([], { paths: [`temp ${shared}`] }), sibling = other();
    put(join(shared, "x"));
    for (const [r, id] of [[root, "a"], [sibling, "b"]]) {
      gitFolder(repo, id);
      put(join(repo, "worktrees", id, "gitdir"), `${join(r, ".git")}\n`);
      put(join(r, ".git"), `gitdir: ${join(repo, "worktrees", id)}\n`);
    }
    put(join(sibling, ".workspace/2026-12-05-other/paths.txt"), `keep ${shared}`);
    run(root);
    assert.ok(existsSync(join(shared, "x")));
  },
  "a worktree that cannot be found puts outside paths by hand and is named"() {
    const out = temp("out"), root = project([], { paths: [`temp ${out}`] });
    put(join(out, "x"));
    rmSync(worktree(root, other()), { recursive: true });
    const r = run(root);
    assert.deepEqual([r.byHand, r.unreadLists, existsSync(out)], [[out], [join(root, ".git/worktrees/w")], true]);
  },
  "another task's temp line on a whole worktree does not stop clearing inside it"() {
    const main = other(), root = worktree(main, project([])), near = join(dirname(root), "near");
    const list = put(join(main, ".workspace/2026-12-05-other/paths.txt"), `temp ${root}`);
    run(root);
    assert.deepEqual(has(root, own, ".git"), [false, true]);
    put(join(root, own, "a.log"));
    put(near);
    setPaths(root, `temp ${near}`);
    put(list, `temp ${dirname(root)}`);
    run(root);
    assert.deepEqual([existsSync(near), ...has(root, `${own}/a.log`)], [true, false], "a temp path beside the worktree stays");
    for (const line of [`keep ${root}`, `temp ${join(root, ".workspace")}`]) {
      put(join(root, own, "a.log"));
      put(list, line);
      run(root);
      assert.deepEqual(has(root, `${own}/a.log`), [true], line);
    }
  },
  "a task folder of the same name in the main folder or another worktree is refused from either side"() {
    const main = project([]), root = worktree(main, project([])), sibling = worktree(main, other(), "s");
    refused(plan(root), /same name/);
    refused(plan(main), /same name/);
    rmSync(join(main, own), { recursive: true });
    assert.equal(plan(root).error, undefined);
    put(join(sibling, own, "a.log"));
    refused(plan(root), /same name/);
  },
  "an open word inside a file or branch name does not refuse; one that stands as a status still does"() {
    const X = `${own}/`, at = (s) => plan(project([], { context: `- 2026-12-23 · เสร็จ · ${s} · ${X}` }));
    for (const s of ["pending-check.mjs", "docs/blocked-list/a.md", "claude/pending-design", "origin/codex/x-pending", "`fix/pending-list`", `${X}pending.md`]) {
      const r = at(s);
      assert.equal(r.error, undefined, s);
      assert.ok(r.cited[0].line.includes(s), s);
    }
    for (const s of ["pending", "`pending`", "claude/pending", "| claude/doing |", "codex/blocked", "pending/notes.md", "blocked...a.md", "not done.md", "in progress.md", "docs/blocked/a.md", "claude/blocked-รอคีย์", "claude/codex/blocked", "claude/pending/", "claude/pending-", "claude/doing/รอ", "gemini/awaiting/approval", "งาน/pending/a.md", "done/pending", "pending-review", "claude/x · pending", "claude/x.pending", "a.md: pending", "a.md-pending", "ค้างอยู่ a.md", "ทำอยู่/a.md", "next:a.md"]) refused(at(s), /still shows/);
    const inPath = plan(project([], { context: `- 2026-12-23 · ทำอยู่ · notes.md · ${X}b.md` }));
    refused(inPath, /ทำอยู่ · notes\.md · .*b\.md/); // the line is shown as written
    const nested = (first) => plan(project([], { context: `${first}\n  - ไฟล์ ${X}` }));
    refused(nested("pending.md · ทำอยู่"), /still shows/);
  },
  "a folder whose real name has other letters in capitals is refused"() {
    const root = project([]);
    renameSync(join(root, own), join(root, ".workspace", "2026-12-01-Demo"));
    refused(plan(root), WINDOWS ? /really named/ : /./);
  },
  "a task folder, or .workspace, that is a link is refused"() {
    const root = temp("proj"), other = project([]);
    if (!link(join(other, own), join(root, own))) return;
    refused(plan(root), /link/);
    const second = temp("proj");
    link(join(other, ".workspace"), join(second, ".workspace"));
    refused(plan(second), /outside/);
  },

  // 5 · where a temp path may be
  "a temp path in the system temp folder goes with the task"() {
    const file = put(temp("out", "x")), root = project([], { paths: [`temp ${dirname(file)}`, `temp ${file}`] });
    assert.deepEqual(run(root).remove, [dirname(file), join(root, own)]);
    assert.deepEqual([existsSync(dirname(file)), ...has(root, own)], [false, false]);
  },
  "outside the system temp folder, that folder itself, and equal to, around or inside the project: by hand"() {
    const root = project(["stray.txt"]), outside = put(join(box, "elsewhere", "x"));
    const all = [outside, tmpdir(), root, dirname(root), join(root, "stray.txt")];
    setPaths(root, ...all.map((p) => `temp ${p}`));
    const r = plan(root);
    assert.deepEqual(r.byHand, all);
    assert.deepEqual(r.remove, [join(root, own, "a.log")]);
  },
  "a system temp folder with an ordinary name: by hand"() {
    const file = put(join(box, "work", "x")), root = project([], { paths: [`temp ${file}`] }), before = tmpdir();
    setTemp(join(box, "work"));
    try { assert.deepEqual(plan(root).byHand, [file]); } finally { setTemp(before); }
  },
  "temp/claude: only items below a scratchpad folder"() {
    const pad = join(tmpdir(), "claude", "s", "1", "scratchpad"), file = put(join(pad, "x"));
    const root = project([], { paths: [`temp ${pad}`] });
    assert.deepEqual(plan(root).byHand, [pad]);
    setPaths(root, `temp ${file}`);
    assert.ok(plan(root).remove.includes(file));
  },

  // 6 and 7 · what remains, and the command line
  "a kept work product elsewhere does not hold the task folder"() {
    const root = project(["docs/report.md"], { paths: ["keep docs/report.md"] });
    run(root);
    assert.deepEqual(has(root, own, "docs/report.md"), [false, true]);
  },
  "a keep line on the task folder itself holds all of it"() {
    const root = project([], { paths: [`keep ${own}`] });
    run(root);
    assert.deepEqual(has(root, `${own}/a.log`, `${own}/paths.txt`), [true, true]);
  },
  "a temp path inside a clone or worktree is by hand"() {
    const clone = temp("clone"), root = project([]);
    put(join(clone, ".git", "HEAD"));
    put(join(clone, "src", "deep", "new.txt"));
    setPaths(root, `temp ${join(clone, "src", "deep")}`);
    assert.equal(run(root).byHand.length, 1);
    assert.ok(existsSync(join(clone, "src", "deep", "new.txt")));
  },
  "paths.txt stays while something is by hand or kept"() {
    for (const line of ["temp stray.txt", `keep ${own}/figs/f.png`]) {
      const root = project(["stray.txt", `${own}/figs/f.png`], { paths: [line] });
      run(root);
      assert.deepEqual(has(root, "stray.txt", `${own}/paths.txt`, `${own}/a.log`), [true, true, false], line);
    }
  },
  "command line: (?) marks only a tracker line that may mean work remains"() {
    const root = project([], { context: `- 2026-12-22 · เสร็จ · เหลือขั้น 2 · ${own}/\n- 2026-12-23 · เสร็จ · ${own}/` });
    assert.match(cli(root).stdout, /\(\?\) = has a word.*\n {2}\(\?\) - 2026-12-22 .*\n {2}- 2026-12-23 /);
  },
  "command line: file names inside a small folder are listed, a folder over 20 files shows its count"() {
    const many = Array.from({ length: 21 }, (_, i) => `${own}/big/f${i}.txt`), out = cli(project([`${own}/logs/deep/b.log`, ...many])).stdout;
    assert.match(out, /\n {4}logs\/ · 1 files · .*\n {6}deep[\\/]b\.log\n/);
    assert.match(out, /\n {4}big\/ · 21 files · /);
    assert.doesNotMatch(out, /f0\.txt/);
  },
  "command line: nothing to delete"() {
    const root = project([], { paths: [`keep ${own}`, `temp ${temp("gone")}`] }), r = cli(root, "--closed", "--yes");
    assert.match(r.stdout, /\nnothing to delete · 1 not found\n$/);
    assert.deepEqual([r.status, ...has(root, `${own}/a.log`)], [0, true]);
  },
  "command line: nothing goes without --yes, and paths not found are counted in the last line"() {
    const root = project([], { paths: [`temp ${temp("gone")}`] });
    assert.equal(cli(root, "--yes").status, 1);
    const dry = cli(root, "--closed");
    assert.match(dry.stdout, /not found \(gone already, or a wrong path: check\)\n.*gone\n.*nothing deleted yet.* 1 not found\n$/);
    assert.deepEqual(has(root, `${own}/a.log`), [true]);
    assert.match(cli(root, "--yes").stderr, /also needs --closed/);
    assert.ok(existsSync(join(root, own, "a.log")));
    assert.match(cli(root, "--closed", "--yes").stdout, /cleared .* 1 not found\n$/);
    assert.deepEqual(has(root, own), [false]);
  },
  "command line: a program the task started is shown, then stopped before the folder goes"() {
    const root = project([]), folder = join(root, own);
    const { pid } = start(folder, "server", `"${process.execPath}" -e "setInterval(() => {}, 1000)"`);
    const alive = () => snapshot().some((p) => p.pid === pid);
    assert.match(cli(root).stdout, /still running, stopped before the folder goes\n {2}server · /);
    assert.ok(alive());
    assert.match(cli(root, "--closed", "--yes").stdout, /stopped server\ncleared /);
    assert.deepEqual([alive(), ...has(root, own)], [false, false]);
  },
};

export function selfTest() {
  const before = Object.fromEntries(["TMPDIR", "TEMP", "TMP"].map((k) => [k, process.env[k]]));
  box = mkdtempSync(join(realpathSync.native(tmpdir()), "clear-task-"));
  mkdirSync(join(box, "Temp"));
  setTemp(join(box, "Temp"));
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n  ${e.message}`); }
  }
  for (const [k, v] of Object.entries(before)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  rmSync(box, { recursive: true, force: true });
  console.log(`self-test ${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1]?.endsWith("clear-task.test.mjs")) selfTest();
