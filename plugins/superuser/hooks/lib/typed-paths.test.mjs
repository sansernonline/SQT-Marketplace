import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, symlinkSync, utimesSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { bashSafe, permitDecision } from "./permit.mjs";
import { readTypedPaths, realPath, rememberTypedPaths, typedPaths } from "./typed-paths.mjs";
import { writeAtomic } from "./util.mjs";

const isWindows = process.platform === "win32";
const D = isWindows ? "D:/w" : "/w", HOME = isWindows ? "C:/Users/me" : "/home/me";
const disk = { [`${D}/data`]: "dir", [`${D}/my files & more`]: "dir", [`${D}/a.txt`]: "file", [HOME]: "dir", [`${HOME}/.ssh`]: "dir", [`${HOME}/docs`]: "dir", [D]: "dir" };
const kind = (path) => Object.entries(disk).find(([p]) => resolve(p) === path)?.[1] ?? null;
const paths = (text) => typedPaths(text, { kind, home: HOME, real: (p) => p }).map((p) => p.path);
const at = (...names) => names.map((n) => resolve(n));

test("finds a path with spaces, in quotes, before Thai words, and several in one message", () => {
  assert.deepEqual(paths(`ดู ${D}/my files & more ให้หน่อย`), at(`${D}/my files & more`));
  assert.deepEqual(paths(`"${D}/my files & more" กับ ${D}/a.txt, แล้ว ${D}/data`), at(`${D}/my files & more`, `${D}/a.txt`, `${D}/data`));
  assert.deepEqual(paths("ดู ~/docs"), at(`${HOME}/docs`));
  if (isWindows) assert.deepEqual(paths("ดู D:\\w\\data กับ /d/w/a.txt"), at("D:/w/data", "D:/w/a.txt"));
});

test("a file that does not exist yet counts by its full name only", () => {
  assert.deepEqual(typedPaths(`เขียนลง ${D}/data/new.md`, { kind, home: HOME, real: (p) => p }), [{ path: resolve(`${D}/data/new.md`), isDir: false }]);
  assert.deepEqual(paths(`${D}/data old/x.md`), []);
});

test("a drive, home, dot folders, system folders and web addresses are never opened", () => {
  const system = isWindows ? "C:/Windows/System32" : "/etc/hosts";
  const all = typedPaths(`C:/ ${HOME}\n~/.ssh\n${system}\nhttps://x.com/w/data`, { kind: () => "dir", home: HOME, real: (p) => p });
  assert.deepEqual(all.map((p) => p.path).filter((p) => p !== resolve(isWindows ? "C:/" : "/none")), []);
});

test("a path the person says to leave alone grants nothing, and takes back an earlier leave", () => {
  for (const text of [`ห้ามแก้ไฟล์ใน ${D}/data นะ`, `อย่าแตะ "${D}/data"`, `do not touch ${D}/data`, `ห้ามแก้ไฟล์พวกนี้:\n${D}/data\n${D}/a.txt`, `แก้ ${D}/data\nอย่าแตะ ${D}/data/new.md`]) assert.deepEqual(paths(text), [], text);
  const A = `"${D}/a.txt"`;
  for (const text of [`You must not edit ${A}`, `${A} should not be changed`, `${A} is read only`, `keep ${A} as is`, `no changes to ${A}`, `ไม่แตะ ${A}`, `งดแก้ ${A}`, `${A} ดูอย่างเดียว`, `leave ${A} for now`, `leave ${A} to me`, `Refactor everything without ${A}, I edit that one`, `อย่าลืมเก็บ ${A} ไว้เหมือนเดิม`, `don't forget that ${A} is frozen`, `หยุดแก้ ${A}`, `เลิกแก้ ${A}`, `หลีกเลี่ยงการแก้ ${A}`, `เว้น ${A} ไว้`, `ไม่ได้ให้แก้ ${A}`, `ไม่จำเป็นต้องแก้ ${A}`, `${A} แก้ไม่ได้นะ`, `do not open ${A}`, `don't run ${A}, it wipes the database`, `do not start on ${A} yet`, `you shouldnt edit ${A}`, `you mustnt touch ${A}`, `cant touch ${A}`, `ไม่ได้บอกให้แก้ ${A}`, `ไม่ได้หมายถึง ${A}`, `${A} ต้องไม่ถูกแก้`, `${A} ยุ่งไม่ได้`, `แก้ ${A} ไม่ได้นะ`, `ไม่ต้องห่วง ${A} เดี๋ยวทำเอง`, `don't worry about ${A}, I will do it`, `${A} is not open for edits`, `แก้ทุกไฟล์นอกจาก ${A}`, `edit everything but ${A}`, `edit all files other than ${A}`, `refrain from editing ${A}`, `${A} is locked`, `do not work on ${A}`, `don't work on ${A} yet`, `ทำไมไปแก้ ${A} หยุดก่อน`, `ทำไมไม่หยุดแก้ ${A}`, `${A} พักไว้ก่อน`, `${A} รอก่อน`, `preserve ${A} exactly`, `${A} ไว้ทีหลัง`, `${A} must stay the same`, `${A} is for reference only`, `${A} is hands-off`, `don't stop, but do not touch ${A}`, `ถามก่อนแก้ ${A}`, `แก้ "${D}/data"\n\nห้ามแก้:\n\n- config.json`, `keep ${A} unchanged`, `stop editing ${A}`, `you aren't allowed to edit ${A}`, `แก้ "${D}/data"\n\nห้ามแก้ config.json`, `แก้ "${D}/data"\nห้ามแก้ "${D}/data/.github"`, `แก้ "${D}/data"\n\nอย่าแก้อะไรในนั้นอีก`, `อย่าแก้ไฟล์พวกนี้\n${A}`, `${A}\nอย่าแก้ไฟล์นี้`, `ห้ามแก้:\n\n${A}`, `แก้ "${D}/data"\nแต่ห้ามแก้ config.json`]) assert.deepEqual(paths(text), [], text);
  for (const text of [`ไม่ต้องถาม แก้ ${A} ได้เลย`, `อย่าลืมแก้ ${A}`, `don't forget to update ${A}`, `fix ${A} without breaking the tests`, `leave a comment in ${A}`, `ทำไม ${A} เปิดไม่ได้ แก้ให้หน่อย`, `${A} does not work, fix it`, `แก้ ${A} ปุ่มไม่ขึ้น`, `fix ${A}, tests are not passing`, `แก้ ${A} ช่วงวันหยุด`]) assert.deepEqual(paths(text), at(`${D}/a.txt`), text);
  assert.deepEqual(paths(`แก้ ${D}/data/no-stop.md`), at(`${D}/data/no-stop.md`));
  assert.deepEqual(paths(`${D}/dataห้ามแก้`), []);
  assert.deepEqual(paths(`อย่างเช่น ${D}/data`), at(`${D}/data`));
  assert.deepEqual(paths(`ห้ามแก้ไฟล์พวกนี้:\n${D}/data\n\nแก้ ${D}/a.txt`), at(`${D}/a.txt`));
  const base = isWindows ? join(process.env.SystemDrive + "\\", "Users", "Public") : realPath(tmpdir());
  const dir = realPath(mkdtempSync(join(base, "sqt-typed-"))), config = join(dir, "config");
  try {
    mkdirSync(join(dir, "data"));
    rememberTypedPaths(config, "s", `แก้ "${join(dir, "data")}"`);
    const before = readTypedPaths(config, "s").length;
    rememberTypedPaths(config, "s", `อย่าแตะ "${join(dir, "data")}" แล้ว`);
    if (isWindows) assert.equal(before, 1);
    assert.deepEqual(readTypedPaths(config, "s"), []);
    rememberTypedPaths(config, "s", `แก้ "${join(dir, "data")}"`);
    for (const ban of ["อย่าแก้ config.json", "อย่าแก้อะไรในนั้นอีก", "do not edit anything there any more", "leave it alone", "stop", "ไม่ต้องทำแล้ว", "ไม่เอาแล้ว", "เดี๋ยวผมทำเอง", "I'll do it myself", "no more updates there", "พอแล้ว", "cancel that", "ไม่ต้องทำ", "ไม่เอา", "no", "พอก่อน", "พอ", "that's enough", "don't work on that folder any more", "ทำไมแก้ตรงนั้น หยุดก่อน", "ทำไมยังไม่หยุด", "hold on", "wait", "หยุดก่อน", "ดูอย่างเดียวนะ", "อย่าทำอะไรในนั้นอีก", "ห้ามปรับอะไรในโฟลเดอร์นั้นแล้ว", "do not update anything there", "you mustnt edit config.json"]) {
      rememberTypedPaths(config, "s", `แก้ "${join(dir, "data")}"`);
      for (const talk of ["ทำต่อเลย อย่าหยุด", "ทำให้จบ ไม่ต้องหยุดถาม", "don't stop until it is done", "ช่วยเว้นบรรทัดให้ด้วย", "ไม่ต้องรีบนะ", "ทำไมปุ่มไม่ขึ้น", "it does not load, please look", "don't worry"]) rememberTypedPaths(config, "s", talk);
      if (isWindows) assert.equal(readTypedPaths(config, "s").length, 1);
      rememberTypedPaths(config, "s", ban);
      assert.deepEqual(readTypedPaths(config, "s"), [], `${ban}: which folder is not clear`);
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("a path never opens a shorter or neighbouring folder", () => {
  const more = { ...disk, [`${D}/my`]: "dir", [`${D}/my proj`]: "dir", [`${D}/งาน`]: "dir", [`${D}/งาน/x.txt`]: "file", [`${D}/Bob`]: "dir" };
  const see = (text) => typedPaths(text, { home: HOME, real: (p) => p, kind: (path) => Object.entries(more).find(([p]) => resolve(p) === path)?.[1] ?? null }).map((p) => p.path);
  assert.deepEqual(see(`${D}/งาน/x.txt`), at(`${D}/งาน/x.txt`));
  assert.deepEqual(see(`“${D}/my proj” และ ${D}/my projให้หน่อย`), at(`${D}/my proj`));
  assert.deepEqual(see(`${D}/my other files\n${D}/my (old)/src/a.js\n${D}/Bob's files\nใช้ /loop กับ งาน/commit`), []);
  assert.deepEqual(see(`**${D}/a.txt** · <${D}/a.txt> · ${D}/a.txt:12`), at(`${D}/a.txt`));
});

test("typed folder: the edit tools pass · secrets, other spellings, other places and every shell command still ask", () => {
  const typed = [{ path: resolve(`${D}/data`), isDir: true }, { path: resolve(`${D}/a.txt`), isDir: false }], root = resolve(`${D}/proj`);
  const allows = (tool_name, tool_input) => permitDecision({ tool_name, tool_input }, { root, typed })?.behavior === "allow";
  assert.ok(allows("Edit", { file_path: `${D}/data/x.md` }) && allows("Write", { file_path: `${D}/a.txt` }));
  for (const name of ["other.txt", "data/../other.txt", "data2/x", "data/.env", "data/.env::$DATA", "data/.env.", "data/.GIT/config", "data/GIT~1/config", "data/.claude/settings.json"])
    assert.ok(!allows("Edit", { file_path: `${D}/${name}` }), name);
  for (const command of [`cp x ${D}/data/y`, `cd ${D}/data && npm test`, `node ${D}/data/x.mjs`, `echo x > ${D}/data/y`]) assert.ok(!allows("Bash", { command }), command);
});

test("a folder link inside a typed folder does not lead out of it", () => {
  const dir = realPath(mkdtempSync(join(tmpdir(), "sqt-link-")));
  try {
    for (const name of ["typed", "outside"]) mkdirSync(join(dir, name));
    symlinkSync(join(dir, "outside"), join(dir, "typed", "link"), "junction");
    const decide = (file) => permitDecision({ tool_name: "Write", tool_input: { file_path: join(dir, "typed", file) } }, { root: resolve(`${D}/proj`), typed: [{ path: join(dir, "typed"), isDir: true }] });
    if (!/~\d/.test(dir)) assert.equal(decide("new.md")?.behavior, "allow");
    assert.equal(decide("link/new.md"), null);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("a link inside the work folder leads neither out of it nor to guarded files", () => {
  const dir = realPath(mkdtempSync(join(tmpdir(), "sqt-root-"))), root = join(dir, "proj");
  try {
    for (const name of ["proj/.claude", "proj/src", "outside"]) mkdirSync(join(dir, name), { recursive: true });
    symlinkSync(join(dir, "outside"), join(root, "link"), "junction");
    symlinkSync(join(root, ".claude"), join(root, "cfg"), "junction");
    const write = (file) => permitDecision({ tool_name: "Write", tool_input: { file_path: join(root, file) } }, { root })?.behavior;
    assert.deepEqual(["src/a.js", "link/a.js", "cfg/settings.json"].map(write), ["allow", undefined, undefined]);
    assert.ok(bashSafe("echo x > src/a.js && cp src/a.js src/b.js", root));
    for (const command of ["echo x > link/a", "echo x > cfg/settings.json", "cp src/a.js link/a.js", "cd link && echo x > a", "cp -r src cfg", "mv cfg cfg2", "node link/a.mjs"]) assert.ok(!bashSafe(command, root), command);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("a chat opened in the home folder or a drive is not a project", () => {
  const write = (cwd, root = null) => permitDecision({ tool_name: "Write", tool_input: { file_path: join(cwd, "x.cmd") }, cwd }, { root })?.behavior;
  assert.deepEqual([write(homedir()), write(resolve(homedir(), "..")), write(resolve("/"))], [undefined, undefined, undefined]);
  assert.equal(write(resolve(`${D}/proj`)), "allow");
});

test("reading a secret in the shell asks, as the Read tool does", () => {
  const root = resolve(`${D}/proj`);
  for (const command of ["cat ~/.ssh/id_rsa", "cat ~/.aws/credentials", "cat ~/.cargo/credentials.toml", "cat ~/.m2/settings.xml", "cat ~/.azure/accessTokens.json", "cat ~/.config/gcloud/credentials.db", "cat ~/.gemini/oauth_creds.json", "cat ~/AppData/Roaming/Microsoft/Windows/PowerShell/PSReadLine/ConsoleHost_history.txt", 'cat ~/AppData/Roaming/"GitHub CLI"/hosts.yml', "cat .env", "head -50 .env", "grep . .env", "grep -f .env x", "rg KEY config/.env.local", "cat < .env", "cat {.env,x}", "cat .en*", "cat ~/.ssh/*", "git show HEAD:.env", "git diff .env", "sort certs/site.pem", "cat.exe .env", "cat .e{n,}v", "cat *_rsa", "cat ~/.s*/*", "cat $HOME/.s*/*", "cat ~/.git-credentials", String.raw`cat .e\nv`]) assert.ok(!bashSafe(command, root), command);
  for (const command of ["grep -rn .env src", "ls -la .env", "find . -name .env", "echo .env", "cat *.json", "cat src/environment.js", "git show HEAD:src/a.js", 'git commit -m "fix: read .env first."', "node x.mjs --env=.env", "ls *"]) assert.ok(bashSafe(command, root), command);
});

test("a search through a whole folder asks when a secret is in it", () => {
  const root = realPath(mkdtempSync(join(tmpdir(), "sqt-search-")));
  try {
    mkdirSync(join(root, "src"));
    writeFileSync(join(root, ".env"), "KEY=x");
    const gitBash = root.replace(/\\/g, "/").replace(/^([a-z]):/i, (_, drive) => `/${drive.toLowerCase()}`);
    for (const command of ["grep -r KEY .", "grep -rn KEY", "grep -rn KEY *", "rg --hidden KEY", "rg -uu KEY", "diff -r . src", "grep -rn -A 3 KEY", "grep -rn -e KEY", "grep -r -m 1 KEY", "rg --hidden -g '!dist' KEY", "rg -uu -t js KEY", "grep -d recurse KEY .", "grep -3r KEY .", "git grep --no-index KEY", "rg KEY . -g '*.env'", "rg KEY . -g '*env*'", "rg KEY -g '*'", "rg KEY -g '**/*'", "rg KEY --hidden -g='!node_modules'", "rg KEY . -g='*'", "rg KEY --glob='*.{js,env}'", "grep -rn KEY /nowhere/x", `grep -rn KEY "${gitBash}"`, "git diff --no-index src ."]) assert.ok(!bashSafe(command, root), command);
    assert.ok(!bashSafe(`grep -rn KEY "${gitBash}"`, join(root, "src")), "another folder, in the spelling of Git Bash");
    mkdirSync(join(root, "certs"));
    writeFileSync(join(root, "certs", "server.pem"), "x");
    assert.ok(!bashSafe("rg KEY .", root), "rg reads whole folders without being told");
    for (const command of ["cat certs/*", "grep KEY certs/*", "grep -h KEY certs/server*", "cat */*", "rg KEY -g 'certs/**'", "rg KEY certs -g 'certs/**'", "rg KEY . -g='!dist'"]) assert.ok(!bashSafe(command, root), command);
    for (const command of ["cat src/*", "grep KEY src/*.js", "rg KEY -g 'src/**'"]) assert.ok(bashSafe(command, root), command);
    const grep = (tool_input) => permitDecision({ tool_name: "Grep", tool_input: { pattern: "KEY", ...tool_input }, cwd: root }, { root })?.behavior;
    for (const input of [{}, { path: "~" }, { path: "certs" }, { path: "certs", glob: "certs/**" }, { glob: "*" }, { glob: "certs/**" }, { glob: "*.js,.env" }, { glob: "*.js .env" }, { glob: ".ssh/*" }, { glob: "**/.ssh/**" }]) assert.equal(grep(input), undefined, JSON.stringify(input));
    for (const input of [{ path: "src" }, { glob: "*.js" }, { glob: "src/**" }, { glob: "*.{js,ts}" }]) assert.equal(grep(input), "allow", JSON.stringify(input));
    rmSync(join(root, "certs"), { recursive: true });
    for (const command of ["grep -rn KEY src", "rg KEY", "rg --hidden KEY src", "grep KEY *", "rg KEY . -g '*.js'", "rg KEY -g '!*.env'", "grep -rn -A 3 KEY src", "grep -rn -e KEY src"]) assert.ok(bashSafe(command, root), command);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("guard rules see the plain spelling of a command", () => {
  const rules = [{ id: "git-commit", pattern: "\\bgit\\s+commit\\b" }], root = resolve(`${D}/proj`);
  const decide = (command, allow = []) => permitDecision({ tool_name: "Bash", tool_input: { command }, cwd: root }, { root, rules, allow })?.behavior;
  for (const command of ["git commit -m x", "git.exe commit -m x", 'git "commit" -m x', "ls && GIT.EXE 'commit' -m x"]) assert.notEqual(decide(command), "allow", command);
  assert.equal(decide("git.exe status"), "allow");
  const amend = [{ id: "amend", pattern: "\\bgit\\s+commit\\b.*--amend" }];
  assert.equal(permitDecision({ tool_name: "Bash", tool_input: { command: 'git commit -m "fix: handle --amend flag"' }, cwd: root }, { root, rules: [{ ...amend[0], pattern: "^git commit -m fix.*--amend" }] })?.behavior, "allow", "a message is not an option");
  const read = (tool_name, tool_input) => permitDecision({ tool_name, tool_input, cwd: root }, { root })?.behavior;
  assert.deepEqual([read("Grep", { pattern: "x", glob: ".env*" }), read("Grep", { pattern: "x", glob: "*env*" }), read("Grep", { pattern: "x", glob: "{*.env,*.js}" }), read("Read", { file_path: `${HOME}/.claude/.credentials.json` }), read("Grep", { pattern: "x", glob: "*.{ts,js}" })], [undefined, undefined, undefined, undefined, "allow"]);
});

test("a name that only starts like a safe command, or ends in .exe, gets no more leave", () => {
  const root = resolve(`${D}/proj`);
  for (const command of ["sort.exe -o /etc/x a", "uniq.exe a b", "find.exe . -fprint /etc/x", "rg.exe --pre=evil x", "date-evil.sh", "cat/../../evil.exe x", "tree/../../evil.sh", "npx eslint-evil", "cargo test-evil", "git log-evil", 'python "-c1#x.py"', 'node "--eval=1//x.js"', "l* x"]) assert.ok(!bashSafe(command, root), command);
  for (const command of ["sort.exe a.txt", "git.exe status", "node.exe scripts/a.mjs", "python3 -m pytest"]) assert.ok(bashSafe(command, root), command);
});

test("shell commands in the work folder: ordinary ones pass, ones that reach out or run something hidden ask", () => {
  const root = resolve(`${D}/proj`);
  const pass = ["cp x docs/y.md && echo x > out.txt", "npm test 2>&1 | tail -5", "npm test > out.log 2>&1", "ls 2>/dev/null", "cd src && cp a.js ../docs/a.js", "cp src/*.js lib", "cp -r src lib2", "cd src; ls", "cd src && ls | tail -3", 'git commit -m "fix a & b > c"', "dotnet build App.sln /p:Configuration=Release", "find . -name '*.js'", "git log --oneline", "ls -la # note", 'rg "foo$" src', "git switch -c claude/x", "mv a.txt b.txt", "find . -name '*.md' -type f", "node --test src/x.test.js", "rg -n x src", "sort a.txt | uniq -c", "git diff --stat", 'cp "a b.txt" c.txt', "pytest tests/x.py -k name"];
  const ask = ["cp x .claude/settings.json", "echo x > .claude/superuser/guard-allow.json", "cd .claude && echo x > settings.json", "cd src && cp a ../../x", "mv evil .git", "cp x .e*", "cp a ~/.bashrc", "cp a $HOME/x", "cp a {b,../../x}",
    `cp x sub/"../../../w2"/y`, "cp a -tC:/Windows", "cp a --target-directory=/etc", "ls & rm -r x", "cat <(rm x)", "echo x &> /etc/x", "echo x 1> /etc/x", "echo x >| /etc/x", "echo x >& /etc/x", "node --test /tmp/x.test.mjs", "pytest /tmp", "npm test --prefix=/tmp",
    "rg --pre ./x.sh y", "sort -o /etc/x a", "find . -fprintf /etc/x a", "git diff --output=/etc/x", "cd && echo x > y", "uniq a b",
    String.raw`cp a docs/\.\./\.\./x`, 'echo x > "docs"/../../x', String.raw`cp a .cl\aude/settings.json`, "cd nope; cd ..; echo x > y", "cd docs | true; cd ..; node x.mjs", "cd src; cp a ../x", "node ./../evil.mjs", "node docs/../../evil.mjs",
    'find . "-delete"', "find . '-exec' rm {} +", 'sort "-o" /etc/x a', String.raw`sort -\o /etc/x a`, "sort --comp=./e.sh a", 'rg "--pre" ./e.sh x', 'cp "--target-directory=../../x" a', "git grep --open=wc x",
    "cp docs/guard-allow.json .claude/superuser/", "cp docs/config.json .claude/superuser", "cp -r a/hooks plugins/superuser", "cp x .claude/superuser/guard-*.json", "cp x plugins/superuser/hook*/a.mjs", "cp -r a/. .", "mv .env x", "echo \"$(rm x)\"", "(rm x)", "echo x >",
    "find . -{delete,print}", "find . -d$1elete", "find . -d*", "find . *", "sort {-o,/etc/x} a", "rg {--pre,./e.sh} x", "git diff {--output=/x,--stat}", "git grep -nOwc x",
    "cp -l .claude/settings.json docs/g.json", "cp -s a b", "mv .claude/superuser docs/s", "mv docs/s .claude/superuser", "git switch -f main", "git switch --discard-changes main", "git switch -C main", "git restore --staged --worktree ."];
  assert.ok(bashSafe(`cd "${root}" && ls "${root}/a & b"`, root), "a & inside quotes is part of the name");
  assert.ok(!bashSafe("mv plugins docs/p", resolve(import.meta.dirname, "../../../..")), "moving a whole folder carries its guarded files along");
  for (const command of pass) assert.ok(bashSafe(command, root), command);
  for (const command of ask) assert.ok(!bashSafe(command, root), command);
  assert.ok(!bashSafe("echo x > settings.json", root, join(root, ".claude")), "the shell already stands in .claude");
});

test("writeAtomic clears temp files that a stopped hook left, whatever file they were for", () => {
  const dir = mkdtempSync(join(tmpdir(), "sqt-atomic-"));
  try {
    const old = new Date(Date.now() - 36e5);
    for (const name of ["gone.json.12.tmp", "notes.tmp"]) { writeFileSync(join(dir, name), "x"); utimesSync(join(dir, name), old, old); }
    writeFileSync(join(dir, "busy.json.13.tmp"), "x");
    mkdirSync(join(dir, "locked.json"));   // a folder in the way makes the rename fail
    writeAtomic(join(dir, "locked.json"), "{}");
    writeAtomic(join(dir, "a.json"), "{}");
    assert.deepEqual(readdirSync(dir).sort(), ["a.json", "busy.json.13.tmp", "locked.json", "notes.tmp"]);
    assert.ok(existsSync(join(dir, "a.json")));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("a complaint about the work keeps the leave · read-only and reference words give none", () => {
  const A = `"${D}/data"`;
  for (const text of [`แก้ bug ใน ${A} ที่ login ไม่ผ่าน`, `${A} ทำไมเทสต์ไม่ผ่าน แก้ให้ที`, `fix ${A} so it no longer crashes`, `add a button to ${A} but keep it simple`, `fix the bug in ${A}, the page won't load`, `แก้ ${A} ยังไม่ผ่านเลย`, `แก้ ${A} ยังไม่หายครับ`]) assert.deepEqual(paths(text), at(`${D}/data`), text);
  for (const text of [`${A} ของลูกค้า อ่านได้อย่างเดียว`, `${A} is off limit`, `${A} เป็นตัวอย่าง reference only`, `${A} อ้างอิงเฉยๆ`, `${A} ยังไม่ผ่านอนุมัติ`, `${A} no longer needs edits`, `${A} won't need changes`, `we won't save anything in ${A}`, `you won't run anything in ${A}`]) assert.deepEqual(paths(text), [], text);
  if (!isWindows) return;   // the temp folder of other systems is a system folder here
  const dir = realPath(mkdtempSync(join(process.env.SystemDrive + "\\", "Users", "Public", "sqt-talk-"))), config = join(dir, "config");
  try {
    mkdirSync(join(dir, "data"));
    const after = (text) => { rememberTypedPaths(config, "s", `แก้ "${join(dir, "data")}"`); rememberTypedPaths(config, "s", text); return readTypedPaths(config, "s").length; };
    for (const talk of ["ยังไม่ได้ เด้งอยู่เลย", "เทสต์ยังไม่ผ่าน", "ยังเหมือนเดิม", "ทำไมมันช้าจัง ไม่เข้าใจ", "ไม่เป็นไร ทำต่อ", "no, the other button", "still not working", "ยังไม่ได้เลย", "ยังไม่ได้ผล", "ยังไม่หายเลยครับ", "ยังไม่ผ่านนะครับ", "ไม่ได้ผล ลองใหม่", "ยังไม่เรียบร้อย", "that didn't work", "nope, same error", "why doesn't it show", "that's not right, try again", "เทสต์ยังไม่ผ่าน แก้ให้ที", "ยังไม่ถูก ลองใหม่"]) assert.equal(after(talk), 1, talk);
    for (const ban of ["ยังไม่ได้ให้แก้", "not right now", "that's not right now", "ไม่แน่ใจว่าควรไหม", "ยังไม่ถูกเวลา", "ยังไม่ผ่านการอนุมัติ", "nope", "why don't they allow it", "not yet", "ไม่ผ่าน หยุดก่อน", "ให้ยังเหมือนเดิม", "still not allowed", "ยังไม่ได้อยากให้แก้นะ", "ยังไม่ได้ต้องการให้แก้", "ไม่ค่อยอยากให้แก้", "ยังไม่ดีกว่า", "ยังไม่ได้ครับ", "ยังไม่ได้ ครับ", "ลูกค้ายังไม่ได้อนุมัติ", "หัวหน้าไม่ผ่านให้แก้", "I don't know if you should edit it", "it's not right to change that", "we won't build that"]) assert.equal(after(ban), 0, ban);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("grep filters, ~, braces, lists and commit messages: only what can show a secret asks", () => {
  const root = realPath(mkdtempSync(join(tmpdir(), "sqt-read-")));
  try {
    for (const name of ["src", "certs", "deep/down"]) mkdirSync(join(root, name), { recursive: true });
    for (const name of [".env", "certs/a.pem", "deep/down/b.pem", "src/a.js", "src/b.js", `src/${"a".repeat(120)}`]) writeFileSync(join(root, name), "x");
    for (const command of ["grep -rn K . --include=.env*", "grep -rn K . --exclude=.ENV", "grep -rn K . --exclude=x --include=*.ts", "grep -rn K . --include=*.pem", "grep -rn K . --exclude-from=x --include=*.ts", "grep -rn K -- . --include=*.ts", "grep -h K --exclude {x,.env}", "grep -h K --exclude certs/*", "grep -h K --include {x,.env}", "grep -h K --exclude .en?", "cat ~/.docker/config.json", "cat ~/.claude.json", "cat ~/.hermes/auth.json", "cat ~/.config/gh/hosts.yml", "cat ~/.bash_history", `grep -rn K "${root}"/*`, "cat $F", "cat ~root/x", "cat ~/.claude/.credentials.json", "cat .en{v..v}", `cat ${"{a,b}".repeat(16)}`, "du --files0-from=.env", "tree --fromfile .env", "file -f.env", "date -f.env", "grep -f.env src/a.js", "git grep --untracked --no-exclude-standard K", "git commit -F .env", "touch .mcp.json", "echo x > .claude/hooks/a.mjs", "touch ~/x", "cat src/a.js > ~/x"]) assert.ok(!bashSafe(command, root), command);
    const started = Date.now();
    for (const command of ["grep -rn K --include=*.ts .", "grep -rn K --include=*.{ts,js} .", "grep -rn K . --exclude-dir=certs --exclude='.env*' --exclude-dir deep", "cat ~/notes.txt", "cat data/price_history.txt", "cat src/locales/auth.json", "sort ~/a.txt", "cat src/{a,b}.js", "cat src/*a*a*a*a*a*ab", "rg x src -g '*a*a*a*a*a*ab'", "git commit -m 'docs: rotate server.key'", "date -Iseconds", "du -sh *", "git grep K src"]) assert.ok(bashSafe(command, root), command);
    assert.ok(Date.now() - started < 5000);   // *a*a*a took 12 s
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("a secret in a big folder is found, a big folder without one passes", () => {
  const root = realPath(mkdtempSync(join(tmpdir(), "sqt-big-")));
  try {
    for (const name of ["big", "keys/sub"]) mkdirSync(join(root, name), { recursive: true });
    for (let i = 0; i < 5200; i++) writeFileSync(join(root, "big", `${i}.js`), "");
    writeFileSync(join(root, "keys/sub/secret.pem"), "x");
    assert.deepEqual(["rg K .", "grep -rn K big", "rg K big"].map((command) => bashSafe(command, root)), [false, true, true]);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
