import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import {
  CANONICAL_TARGETS,
  createSystemRunner,
  formatReportText,
  parseCliArgs,
  resolveTargetIds,
  runWindowsBatch,
  syncDirectoryExact,
  updateAllPlugins,
} from "./update-all-plugins.mjs";
import { install } from "./install-hermes.mjs";

function withSandbox(fn) {
  const dir = mkdtempSync(join(tmpdir(), "sqt-upd-test-"));
  try {
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function putFile(base, rel, text) {
  const full = join(base, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text, "utf8");
}

function seedMiniRepo(root, version = "4.27.0") {
  const repo = join(root, "repo");
  putFile(
    repo,
    ".claude-plugin/marketplace.json",
    JSON.stringify({ name: "sqt-marketplace", plugins: [{ name: "superuser" }, { name: "e-commerce" }] })
  );
  for (const name of ["superuser", "e-commerce"]) {
    putFile(repo, `plugins/${name}/.claude-plugin/plugin.json`, JSON.stringify({ name, version }));
    putFile(repo, `dist/claude-web/${name}.zip`, `ZIP-${name}-${version}`);
    putFile(repo, `dist/antigravity/${name}/plugin.json`, JSON.stringify({ name: `sqt-${name}`, version }));
    putFile(repo, `dist/gemini-cli/${name}/gemini-extension.json`, JSON.stringify({ name: `sqt-${name}`, version }));
    putFile(repo, `dist/kimi/${name}/kimi.plugin.json`, JSON.stringify({ name: `sqt-${name}`, version }));
    putFile(repo, `dist/chat-web/${name}/worker/instructions.md`, `Instructions for ${name} ${version}\n`);
    putFile(repo, `dist/chat-web/${name}/worker/knowledge/01-core.md`, `Knowledge ${name} ${version}\n`);
  }
  putFile(repo, "scripts/install/CLAUDE.global.md", `<!-- sqt-core-rules -->\nRules ${version}\n`);
  putFile(repo, "plugins/superuser/skills/superuser/templates/statusline.mjs", "console.log('status');\n");
  return repo;
}

test("แปลงชื่อปลายทางและชื่อย่อให้ครบทั้ง 6 กลุ่มที่ผู้ใช้เรียก", () => {
  assert.deepEqual(resolveTargetIds("all"), CANONICAL_TARGETS);
  assert.deepEqual(
    resolveTargetIds("clude desktop, claude cli, kimi, chatgpt, gemini, antigravity"),
    ["claude-desktop", "claude-cli", "kimi", "kimi-desktop", "chatgpt", "gemini-cli", "gemini-web", "antigravity"]
  );
  assert.throws(() => resolveTargetIds("unknown-tool"), /ไม่รู้จักชื่อปลายทาง "unknown-tool"/);
});

test("อ่านอาร์กิวเมนต์ CLI ครบทุกตัวเลือกและกันการกลืน flag ถัดไปเมื่อลืมใส่ค่า", () => {
  const parsed = parseCliArgs([
    "--targets=claude,agy",
    "--plugins",
    "superuser",
    "--sync-dir=/tmp/out",
    "--dry-run",
    "--install-missing",
    "--mark-web-synced",
    "--json",
  ]);
  assert.equal(parsed.targets, "claude,agy");
  assert.equal(parsed.plugins, "superuser");
  assert.equal(parsed.syncDir, "/tmp/out");
  assert.equal(parsed.dryRun, true);
  assert.equal(parsed.installMissing, true);
  assert.equal(parsed.markWebSynced, true);
  assert.equal(parsed.json, true);
  assert.throws(() => parseCliArgs(["--bogus"]), /ไม่รู้จักตัวเลือก "--bogus"/);
  assert.throws(() => parseCliArgs(["--sync-dir", "--dry-run"]), /ตัวเลือก "--sync-dir" ต้องระบุค่าตามหลัง/);
  assert.throws(() => parseCliArgs(["--targets="]), /ตัวเลือก "--targets" ต้องระบุค่าตามหลัง/);
});

test("runWindowsBatch ส่งอาร์กิวเมนต์ที่มี & () %PATH% และ \\ ท้ายพาธเข้า node ผ่าน cmd.exe ได้ตรงทุกตัวอักษร", { skip: process.platform !== "win32" }, () =>
  withSandbox((root) => {
    const echoJs = join(root, "Sub Agents & (Skills)", "echo-args.mjs");
    putFile(root, "Sub Agents & (Skills)/echo-args.mjs", "process.stdout.write(JSON.stringify(process.argv.slice(2)));\n");
    putFile(root, "Sub Agents & (Skills)/shim.cmd", `@echo off\r\n"${process.execPath}" "%~dp0echo-args.mjs" %*\r\n`);

    const trickyArgs = ["C:\\Dir & (1)\\", "literal-%PATH%-ok", "a!b^c"];
    const res = runWindowsBatch({
      comspec: process.env.ComSpec || "cmd.exe",
      resolved: join(root, "Sub Agents & (Skills)", "shim.cmd"),
      args: trickyArgs,
      repoRoot: root,
      env: process.env,
    });
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(JSON.parse(res.stdout), trickyArgs);
  }));

test("claude ที่เป็นไฟล์ .cmd ได้เวลา git clone 10 นาทีเหมือน .exe", { skip: process.platform !== "win32" }, () =>
  withSandbox((root) => {
    putFile(root, "bin/claude.cmd", "@echo off\r\necho %CLAUDE_CODE_PLUGIN_GIT_TIMEOUT_MS%\r\n");
    const env = { PATH: join(root, "bin"), PATHEXT: ".EXE;.CMD", ComSpec: process.env.ComSpec, SystemRoot: process.env.SystemRoot };
    assert.equal(createSystemRunner({ repoRoot: root, env }).exec("claude", []).stdout.trim(), "600000");
  }));

test("Antigravity คืนโฟลเดอร์ปลั๊กอินเดิมจากสำรองเมื่อการติดตั้งรุ่นใหม่ล้มเหลว และรักษาค่า disabled", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    const home = join(root, "home");
    putFile(home, ".gemini/config/plugins/sqt-superuser/plugin.json", JSON.stringify({ name: "sqt-superuser", version: "4.26.2" }));

    // รอบแรกจำลอง uninstall ลบโฟลเดอร์เดิมแล้ว install พัง -> ต้องได้โฟลเดอร์ 4.26.2 คืนมา
    const failRunner = {
      which: (cmd) => (cmd === "agy" ? "/bin/agy" : null),
      exec: (_cmd, args) => {
        if (args[1] === "list") return { status: 0, stdout: "[]", stderr: "" };
        if (args[1] === "uninstall") rmSync(join(home, ".gemini/config/plugins/sqt-superuser"), { recursive: true, force: true });
        if (args[1] === "install") return { status: 1, stdout: "", stderr: "install failed" };
        return { status: 0, stdout: "", stderr: "" };
      },
    };
    const failed = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      targets: "antigravity",
      runner: failRunner,
      checkDist: false,
      log: () => {},
    });
    assert.equal(failed.ok, false);
    assert.equal(
      JSON.parse(readFileSync(join(home, ".gemini/config/plugins/sqt-superuser/plugin.json"), "utf8")).version,
      "4.26.2"
    );

    // รอบสองติดตั้งสำเร็จและคงสถานะ disabled
    const calls = [];
    const okRunner = {
      which: (cmd) => (cmd === "agy" ? "/bin/agy" : null),
      exec: (cmd, args) => {
        calls.push(`${cmd} ${args.join(" ")}`);
        if (args[1] === "list") return { status: 0, stdout: JSON.stringify([{ name: "sqt-superuser", enabled: false }]), stderr: "" };
        if (args[1] === "install") {
          const plugin = args[2].split("/").pop();
          putFile(home, `.gemini/config/plugins/sqt-${plugin}/plugin.json`, JSON.stringify({ name: `sqt-${plugin}`, version: "4.27.0" }));
        }
        return { status: 0, stdout: "", stderr: "" };
      },
    };
    const ok = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      targets: "antigravity",
      runner: okRunner,
      checkDist: false,
      log: () => {},
    });
    assert.equal(ok.ok, true);
    assert.ok(calls.includes("agy plugin disable sqt-superuser"));
  }));

test("Claude CLI ข้ามเมื่อยังไม่มีปลั๊กอิน SQT และคืนสถานะ remote-behind เมื่อ GitHub ยังเก่ากว่า", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    const home = join(root, "home");

    const emptyRes = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      targets: "claude-cli",
      runner: { which: (cmd) => (cmd === "claude" ? "/bin/claude" : null), exec: () => ({ status: 0, stdout: "", stderr: "" }) },
      checkDist: false,
      log: () => {},
    });
    assert.equal(emptyRes.results[0].status, "skipped");
    assert.equal(existsSync(join(home, ".claude", "CLAUDE.md")), false);

    putFile(
      home,
      ".claude/plugins/known_marketplaces.json",
      JSON.stringify({ "sqt-marketplace": { source: { source: "github", repo: "sansernonline/SQT-Marketplace" } } })
    );
    putFile(
      home,
      ".claude/plugins/installed_plugins.json",
      JSON.stringify({
        version: 2,
        plugins: { "superuser@sqt-marketplace": [{ scope: "user", version: "4.26.2" }] },
      })
    );

    const res = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      targets: "claude-cli",
      runner: { which: (cmd) => (cmd === "claude" ? "/bin/claude" : null), exec: () => ({ status: 0, stdout: "", stderr: "" }) },
      checkDist: false,
      log: () => {},
    });
    assert.equal(res.results[0].status, "remote-behind");
    assert.equal(res.results[0].changes[0].action, "remote-behind");
    assert.ok(existsSync(join(home, ".claude", "CLAUDE.md")));
    assert.ok(existsSync(join(home, ".claude", "superuser", "statusline.mjs")));
  }));

test("Kimi CLI ไม่ติดตั้งปลั๊กอินใหม่เองเมื่อยังไม่มีในเครื่อง เว้นแต่ระบุ --plugins หรือ --install-missing", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    const home = join(root, "home");

    const noBinary = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      targets: "kimi-cli",
      runner: { which: () => null, exec: () => ({ status: 127, stdout: "", stderr: "" }) },
      checkDist: false,
      log: () => {},
    });
    assert.equal(noBinary.results[0].status, "skipped");
    assert.match(noBinary.results[0].notes[0], /\/plugins install/);

    const calls = [];
    const kimiRunner = {
      which: (cmd) => (cmd === "kimi" ? "/bin/kimi" : null),
      exec: (cmd, args) => {
        calls.push(`${cmd} ${args.join(" ")}`);
        return { status: 0, stdout: "", stderr: "" };
      },
    };

    const notInstalledYet = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      targets: "kimi-cli",
      runner: kimiRunner,
      checkDist: false,
      log: () => {},
    });
    assert.equal(notInstalledYet.results[0].status, "skipped");
    assert.equal(calls.length, 0);

    const explicitInstall = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      targets: "kimi-cli",
      plugins: "superuser",
      runner: kimiRunner,
      checkDist: false,
      log: () => {},
    });
    assert.equal(explicitInstall.results[0].status, "updated");
    assert.deepEqual(calls, ["kimi plugin install ./dist/kimi/superuser"]);
  }));

test("Kimi desktop ลงเฉพาะตัวที่รุ่นเก่า ข้ามเมื่อแอปเปิดอยู่ และบอกตัวที่ลงไม่สำเร็จ", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    const pluginHome = join(root, "kimi-home");
    putFile(pluginHome, "plugins/managed/sqt-superuser/kimi.plugin.json", JSON.stringify({ name: "sqt-superuser", version: "4.26.0" }));
    const superuserDir = join(repo, "dist", "kimi", "superuser");
    const requested = [];
    const update = (kimiDesktop, extra = {}) =>
      updateAllPlugins({ repoRoot: repo, homeDir: join(root, "home"), env: {}, targets: "kimi-desktop", checkDist: false, log: () => {}, kimiDesktop, ...extra }).results[0];
    const app = { pluginHome, isRunning: () => false, install: (dirs) => { requested.push(...dirs); return { installed: dirs, problems: [] }; } };

    assert.equal(update(app, { dryRun: true }).status, "dry-run");
    assert.match(update({ ...app, isRunning: () => true }).notes[0], /ปิดแอป/);
    assert.deepEqual(requested, []);

    assert.equal(update(app).status, "updated");
    assert.deepEqual(requested, [superuserDir]);
    assert.equal(update({ ...app, install: () => ({ installed: [], problems: ["x: ลงไม่ได้"] }) }).status, "failed");

    putFile(pluginHome, "plugins/managed/sqt-superuser/kimi.plugin.json", JSON.stringify({ name: "sqt-superuser", version: "4.27.0" }));
    for (const leftover of ["sqt-superuser.backup-1", "sqt-superuser-AbC123"])
      putFile(pluginHome, `plugins/managed/${leftover}/kimi.plugin.json`, JSON.stringify({ name: "sqt-superuser", version: "4.26.0" }));
    assert.equal(update({ ...app, isRunning: () => true }).status, "up-to-date");
    assert.deepEqual(requested, [superuserDir]);
  }));

function seedCodex(codexHome, versions, { sourceType = "git", disabled = [] } = {}) {
  const sections = Object.entries(versions).map(([name, version]) => {
    putFile(codexHome, `plugins/cache/sqt-marketplace/${name}/${version}/plugin.json`, "{}");
    return `[plugins."${name}@sqt-marketplace"]\nenabled = ${!disabled.includes(name)}\n`;
  });
  putFile(codexHome, "config.toml", [`[marketplaces.sqt-marketplace]\nsource_type = "${sourceType}"\n`, ...sections, "[other]\nenabled = false\n"].join("\n"));
}

test("Codex ลงเฉพาะตัวที่รุ่นเก่า ลองดาวน์โหลดซ้ำเมื่อหมดเวลา และไม่เปิดตัวที่ผู้ใช้ปิด", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    const codexHomeDir = join(root, "codex");
    let calls = [], upgradeResults = [], published = "4.27.0";
    const ok = { status: 0, stdout: "", stderr: "" };
    const runner = {
      which: (cmd) => (cmd === "codex" ? "/bin/codex" : null),
      exec: (cmd, args) => {
        calls.push(args.slice(1, 3).join(" "));
        if (args[1] === "marketplace") return upgradeResults.shift() ?? ok;
        const name = args[2].split("@")[0];
        rmSync(join(codexHomeDir, "plugins/cache/sqt-marketplace", name), { recursive: true, force: true });
        putFile(codexHomeDir, `plugins/cache/sqt-marketplace/${name}/${published}/plugin.json`, "{}");
        return ok;
      },
    };
    const update = (extra = {}) => {
      calls = [];
      return updateAllPlugins({ repoRoot: repo, homeDir: join(root, "home"), env: {}, codexHomeDir, targets: "codex", checkDist: false, log: () => {}, runner, ...extra }).results[0];
    };

    assert.equal(update({ runner: { which: () => null } }).status, "skipped");
    assert.match(update().notes[0], /ยังไม่ได้ติดตั้ง/);

    seedCodex(codexHomeDir, { superuser: "4.9.0", "e-commerce": "4.27.0" });
    assert.equal(update({ dryRun: true }).status, "dry-run");
    assert.deepEqual(calls, []);

    upgradeResults = [{ status: 1, stdout: "", stderr: "WARNING: x\nFailed to upgrade\ngit clone timed out after 30s" }];
    assert.equal(update().status, "updated");
    assert.deepEqual(calls, ["marketplace upgrade", "marketplace upgrade", "add superuser@sqt-marketplace"]);
    assert.equal(update().status, "up-to-date");
    assert.deepEqual(calls, []);

    seedCodex(codexHomeDir, { superuser: "4.9.0" }, { disabled: ["superuser"] });
    rmSync(join(codexHomeDir, "plugins/cache/sqt-marketplace/superuser/4.27.0"), { recursive: true });
    assert.match(update().notes[0], /ปิดไว้ใน Codex: superuser/);
    assert.deepEqual(calls, []);

    seedCodex(codexHomeDir, { superuser: "4.9.0" });
    upgradeResults = [{ status: 1, stdout: "", stderr: "repository not found" }];
    const offline = update();
    assert.equal(offline.status, "failed");
    assert.match(offline.notes.join(" "), /repository not found/);
    assert.deepEqual(calls, ["marketplace upgrade"]);

    published = "4.20.0";
    assert.equal(update().status, "remote-behind");

    published = "4.29.0"; // โฟลเดอร์นี้ยังไม่ได้ git pull
    assert.deepEqual([update().status, update().status], ["updated", "up-to-date"]);
    assert.match(update().notes.join(" "), /git pull/);
    assert.deepEqual(calls, []);

    published = "4.27.0";
    seedCodex(codexHomeDir, { superuser: "4.9.0" }, { sourceType: "local" });
    rmSync(join(codexHomeDir, "plugins/cache/sqt-marketplace/superuser/4.29.0"), { recursive: true });
    assert.equal(update().status, "updated");
    assert.deepEqual(calls, ["add superuser@sqt-marketplace"]);
  }));

test("Hermes ลงทั้งชุดเมื่อมีตัวรุ่นเก่า และเลือกบางตัวแล้วตัวอื่นไม่หาย", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    for (const name of ["superuser", "e-commerce"]) putFile(repo, `dist/hermes/${name}/skills/${name}-skill/SKILL.md`, name);
    const hermesHomeDir = join(root, "hermes");
    const target = join(hermesHomeDir, "skills", "sqt-marketplace");
    const update = (extra = {}) =>
      updateAllPlugins({ repoRoot: repo, homeDir: join(root, "home"), env: {}, hermesHomeDir, targets: "hermes", checkDist: false, log: () => {}, ...extra }).results[0];

    assert.match(update().notes[0], /ไม่พบ Hermes/);
    mkdirSync(hermesHomeDir);
    assert.equal(update().status, "skipped");
    assert.equal(update({ plugins: "e-commerce" }).status, "updated");
    assert.equal(existsSync(join(target, "superuser-skill")), false);
    assert.equal(update().status, "up-to-date");

    assert.equal(update({ plugins: "superuser" }).status, "updated");
    assert.equal(existsSync(join(target, "e-commerce-skill")), true);

    for (const name of ["superuser", "e-commerce"]) putFile(repo, `plugins/${name}/.claude-plugin/plugin.json`, JSON.stringify({ name, version: "4.28.0" }));
    assert.equal(update({ dryRun: true }).status, "dry-run", "โหมดจำลองต้องเห็นรุ่นใหม่แม้ยังไม่ได้สร้าง dist");
    for (const name of ["superuser", "e-commerce"]) putFile(repo, `dist/antigravity/${name}/plugin.json`, JSON.stringify({ version: "4.28.0" }));
    putFile(target, "mine/SKILL.md", "mine");
    const updated = update();
    assert.deepEqual(updated.changes.map((change) => `${change.before} ${change.after} ${change.action}`), ["4.27.0 4.28.0 updated", "4.27.0 4.28.0 updated"]);
    assert.match(updated.notes.join(" "), /สำรอง skill .* 1 ตัว/);

    // รายการของสคริปต์รุ่นแรกมีแต่ชื่อ skill ถือว่าลงทุกตัว
    putFile(target, ".made-by-sqt-marketplace", "{}");
    assert.equal(update().changes[0].before, "ไม่ทราบรุ่น");

    rmSync(join(repo, "dist/hermes/superuser"), { recursive: true });
    assert.equal(update({ force: true }).status, "failed");
    rmSync(join(repo, "dist/antigravity/superuser"), { recursive: true });
    const failed = update({ force: true });
    assert.deepEqual(failed.changes.map((change) => change.action), ["failed", "failed"]);
    assert.equal(existsSync(join(target, "superuser-skill")), true);
  }));

test("syncDirectoryExact เทียบแฮชโดยไม่ถือ CRLF เป็นไฟล์แก้ และลบไฟล์เก่าที่เกินออก", () =>
  withSandbox((root) => {
    const src = join(root, "src");
    const dst = join(root, "dst");
    putFile(src, "instructions.md", "line1\nline2\n");
    putFile(dst, "instructions.md", "line1\r\nline2\r\n");
    putFile(dst, "knowledge/old.md", "remove me\n");

    const r = syncDirectoryExact(src, dst);
    assert.equal(r.copiedCount, 0);
    assert.equal(r.removedCount, 1);
    assert.equal(existsSync(join(dst, "knowledge/old.md")), false);
  }));

test("ชุดเว็บในโหมด --dry-run คืนสถานะ dry-run และคัดลอกซ้ำได้เมื่อไฟล์ใน sync-dir หายหรือใส่ --force", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    const home = join(root, "home");
    const syncDir = join(root, "sync");

    const dry = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      syncDir,
      dryRun: true,
      targets: "claude-desktop,chatgpt,gemini-web",
      runner: { which: () => null, exec: () => ({ status: 127, stdout: "", stderr: "" }) },
      checkDist: false,
      log: () => {},
    });
    assert.ok(dry.results.every((r) => r.status === "dry-run"));
    assert.equal(existsSync(syncDir), false);

    const live = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      syncDir,
      targets: "claude-desktop,chatgpt,gemini-web",
      markWebSynced: true,
      runner: { which: () => null, exec: () => ({ status: 127, stdout: "", stderr: "" }) },
      checkDist: false,
      log: () => {},
    });
    assert.equal(live.ok, true);
    assert.match(formatReportText(live), /→/);

    // ลบไฟล์ zip ใน syncDir แล้วรันซ้ำ -> ต้องตรวจพบและคัดลอกกลับเข้ามาใหม่แม้แฮชใน state ตรงเดิม
    rmSync(join(syncDir, "claude-desktop", "superuser.zip"));
    const repaired = updateAllPlugins({
      repoRoot: repo,
      homeDir: home,
      env: {},
      syncDir,
      targets: "claude-desktop",
      runner: { which: () => null, exec: () => ({ status: 127, stdout: "", stderr: "" }) },
      checkDist: false,
      log: () => {},
    });
    assert.equal(existsSync(join(syncDir, "claude-desktop", "superuser.zip")), true);
    assert.equal(repaired.results[0].changes.find((c) => c.plugin === "superuser")?.action, "web-ready");
  }));

function runTarget(root, target, runner) {
  return updateAllPlugins({ repoRoot: join(root, "repo"), homeDir: join(root, "home"), env: {}, targets: target, runner, checkDist: false, log: () => {} });
}

for (const [target, cmd, dir, manifest] of [
  ["antigravity", "agy", ".gemini/config/plugins/sqt-superuser", "plugin.json"],
  ["gemini-cli", "gemini", ".gemini/extensions/sqt-superuser", "gemini-extension.json"],
]) {
  for (const [label, onInstall] of [
    ["ทิ้งโฟลเดอร์ครึ่ง ๆ", (home) => { putFile(home, `${dir}/partial.txt`, "x"); return { status: 1, stdout: "", stderr: "" }; }],
    ["คืน 0 แต่ไม่เขียนไฟล์", () => ({ status: 0, stdout: "", stderr: "" })],
  ]) {
    test(`${target} ติดตั้งแล้ว${label} ต้องรายงานล้มเหลวและคืนของเดิมครบ`, () =>
      withSandbox((root) => {
        seedMiniRepo(root);
        const home = join(root, "home");
        putFile(home, `${dir}/${manifest}`, JSON.stringify({ name: "sqt-superuser", version: "4.26.2" }));
        putFile(home, `${dir}/old.txt`, "old");
        const res = runTarget(root, target, {
          which: (c) => (c === cmd ? c : null),
          exec: (_c, args) => {
            if (args[1] === "uninstall") rmSync(join(home, dir), { recursive: true, force: true });
            return args[1] === "install" ? onInstall(home) : { status: 0, stdout: "", stderr: "" };
          },
        });
        assert.equal(res.ok, false);
        assert.equal(readFileSync(join(home, dir, "old.txt"), "utf8"), "old");
        assert.equal(existsSync(join(home, dir, "partial.txt")), false);
      }));
  }
}

test("Claude CLI รายงานล้มเหลวเมื่อคำสั่งคืน 0 แต่รุ่นไม่ขยับ และไม่ทับ CLAUDE.md ที่ผู้ใช้เขียนเอง", () =>
  withSandbox((root) => {
    seedMiniRepo(root);
    const home = join(root, "home");
    putFile(home, ".claude/CLAUDE.md", "my own rules");
    putFile(home, ".claude/plugins/known_marketplaces.json", JSON.stringify({ "sqt-marketplace": { source: { source: "directory", path: "/other" } } }));
    putFile(home, ".claude/plugins/installed_plugins.json", JSON.stringify({ version: 2, plugins: { "superuser@sqt-marketplace": [{ scope: "user", version: "4.26.2" }] } }));
    const res = runTarget(root, "claude-cli", { which: (c) => (c === "claude" ? c : null), exec: () => ({ status: 0, stdout: "", stderr: "" }) });
    assert.equal(res.ok, false);
    assert.equal(res.results[0].changes[0].action, "failed");
    assert.equal(readFileSync(join(home, ".claude/CLAUDE.md"), "utf8"), "my own rules");
  }));

function putLite(repo, version, text, { source = true, dist = true } = {}) {
  const manifest = JSON.stringify({ version });
  if (source) {
    putFile(repo, "plugins-lite/superuser-lite/.claude-plugin/plugin.json", manifest);
    putFile(repo, "plugins-lite/superuser-lite/skills/fix-bug/SKILL.md", text);
  }
  if (dist) {
    putFile(repo, "dist/lite/antigravity/superuser-lite/plugin.json", manifest);
    putFile(repo, "dist/lite/hermes/superuser-lite/skills/fix-bug/SKILL.md", text);
  }
}

test("แก้เฉพาะ plugins-lite แล้วอัปเดต Hermes ต้องสร้าง dist ใหม่ก่อนลง", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    putLite(repo, "1.0.0", "1.0.0");
    putFile(repo, "scripts/build/build-targets.mjs", 'import { cpSync } from "node:fs";\ncpSync("plugins-lite/superuser-lite/skills", "dist/lite/hermes/superuser-lite/skills", { recursive: true });\ncpSync("plugins-lite/superuser-lite/.claude-plugin/plugin.json", "dist/lite/antigravity/superuser-lite/plugin.json");\n');
    const hermesHomeDir = join(root, "hermes");
    mkdirSync(hermesHomeDir);
    install(join(repo, "dist", "hermes"), hermesHomeDir, ["superuser-lite"]);

    putLite(repo, "1.1.0", "1.1.0", { dist: false });
    const result = updateAllPlugins({ repoRoot: repo, homeDir: join(root, "home"), env: {}, hermesHomeDir, targets: "hermes", log: () => {} }).results[0];
    assert.equal(result.status, "updated");
    assert.equal(readFileSync(join(hermesHomeDir, "skills", "sqt-marketplace", "fix-bug", "SKILL.md"), "utf8"), "1.1.0");
  }));

test("Hermes ที่ลงชุดเล็กอัปเดตจาก dist/lite และไม่สลับเป็นชุดเต็ม", () =>
  withSandbox((root) => {
    const repo = seedMiniRepo(root, "4.27.0");
    putFile(repo, "dist/hermes/superuser/skills/superuser-skill/SKILL.md", "full");
    const release = (version, text) => putLite(repo, version, text);
    release("1.0.0", "old");
    const hermesHomeDir = join(root, "hermes");
    const target = join(hermesHomeDir, "skills", "sqt-marketplace");
    mkdirSync(hermesHomeDir);
    install(join(repo, "dist", "hermes"), hermesHomeDir, ["superuser-lite"]);
    const update = (extra = {}) =>
      updateAllPlugins({ repoRoot: repo, homeDir: join(root, "home"), env: {}, hermesHomeDir, targets: "hermes", checkDist: false, log: () => {}, ...extra }).results[0];

    assert.equal(update().status, "up-to-date");
    release("1.1.0", "new");
    assert.equal(update({ dryRun: true }).status, "dry-run");
    const updated = update();
    assert.equal(updated.status, "updated");
    assert.deepEqual(updated.changes, [{ plugin: "superuser-lite", before: "1.0.0", after: "1.1.0", action: "updated" }]);
    assert.equal(readFileSync(join(target, "fix-bug", "SKILL.md"), "utf8"), "new");

    const asked = update({ plugins: "superuser", installMissing: true, force: true });
    assert.equal(asked.status, "updated");
    assert.match(asked.notes.join(" "), /เฉพาะชุดเล็ก/);
    assert.equal(existsSync(join(target, "superuser-skill")), false);

    rmSync(join(repo, "dist", "lite"), { recursive: true });
    const gone = update();
    assert.equal(gone.status, "failed");
    assert.equal(gone.changes[0].after, "ไม่พบ dist/lite");
    assert.equal(existsSync(join(target, "fix-bug")), true);
  }));
