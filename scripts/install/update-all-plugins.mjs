#!/usr/bin/env node
// อัปเดตปลั๊กอินทั้งหมดของ SQT-Marketplace ให้เครื่องมือปลายทางในคำสั่งเดียว
// รองรับ: Claude CLI · Claude Desktop (แท็บ Code + Cowork/เว็บ) · Google Antigravity · Gemini (CLI + เว็บ) · Kimi (CLI + desktop) · Codex · Hermes · ChatGPT
//
// ตัวอย่าง:
//   node scripts/install/update-all-plugins.mjs --dry-run
//   node scripts/install/update-all-plugins.mjs
//   node scripts/install/update-all-plugins.mjs --targets=claude-cli,antigravity,gemini
//   node scripts/install/update-all-plugins.mjs --sync-dir="G:/My Drive/SQT-Plugins" --mark-web-synced
//   node scripts/install/update-all-plugins.mjs --self-test

import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { homedir, tmpdir } from "node:os";
import { delimiter, dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { install as installStatusline } from "./install-statusline.mjs";
import { findKimiDesktop } from "./kimi-desktop.mjs";
import { bundleVersions, hermesHome, install as installHermes, installedPlugins as readHermesPlugins } from "./install-hermes.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_REPO_ROOT = resolve(HERE, "..", "..");
const TEXT_FILE_PATTERN = /\.(md|mjs|js|json|py|toml|txt|yaml|yml|cmd|ps1|sh|svg|html|css)$/i;
const MAX_CHAT_WEB_INSTRUCTIONS_CHARS = 8000;
const MAX_CHAT_WEB_FILES_PER_ROLE = 10;
const CODEX_MARKET_URL = "https://github.com/sansernonline/SQT-Marketplace.git";
// Codex ให้เวลาดาวน์โหลดครั้งละ 30 วินาทีและตั้งเพิ่มไม่ได้ เน็ตช้าจึงต้องลองซ้ำ
const CODEX_DOWNLOAD_TRIES = 5;

export const CANONICAL_TARGETS = [
  "claude-cli",
  "claude-desktop",
  "antigravity",
  "gemini-cli",
  "kimi",
  "kimi-desktop",
  "codex",
  "hermes",
  "chatgpt",
  "gemini-web",
];

const TARGET_EXPANSIONS = {
  all: CANONICAL_TARGETS,
  "claude-cli": ["claude-cli"],
  claude: ["claude-cli"],
  "claude-code": ["claude-cli"],
  claudecli: ["claude-cli"],
  "claude-desktop": ["claude-desktop"],
  "clude-desktop": ["claude-desktop"],
  claudedesktop: ["claude-desktop"],
  "claude-web": ["claude-desktop"],
  cowork: ["claude-desktop"],
  desktop: ["claude-desktop"],
  antigravity: ["antigravity"],
  agy: ["antigravity"],
  gemini: ["gemini-cli", "gemini-web"],
  "gemini-cli": ["gemini-cli"],
  geminicli: ["gemini-cli"],
  "gemini-web": ["gemini-web"],
  geminiweb: ["gemini-web"],
  kimi: ["kimi", "kimi-desktop"],
  "kimi-cli": ["kimi"],
  kimicli: ["kimi"],
  "kimi-desktop": ["kimi-desktop"],
  kimidesktop: ["kimi-desktop"],
  codex: ["codex"],
  "codex-cli": ["codex"],
  hermes: ["hermes"],
  "hermes-agent": ["hermes"],
  chatgpt: ["chatgpt"],
  "chatgpt-web": ["chatgpt"],
  "custom-gpt": ["chatgpt"],
  gpt: ["chatgpt"],
};

const stampNow = () => new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const toForwardSlash = (p) => p.replace(/\\/g, "/");
const normalizeLf = (text) => text.replace(/\r\n/g, "\n");

function readJsonSafe(filePath, fallback = null) {
  if (!existsSync(filePath)) return fallback;
  try {
    const raw = readFileSync(filePath, "utf8");
    const clean = raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw;
    return JSON.parse(clean);
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, value) {
  mkdirSync(dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.tmp`;
  writeFileSync(tmpPath, JSON.stringify(value, null, 2) + "\n", "utf8");
  renameSync(tmpPath, filePath);
}

export function hashFileNormalized(filePath) {
  let buf = readFileSync(filePath);
  if (TEXT_FILE_PATTERN.test(filePath)) {
    buf = Buffer.from(normalizeLf(buf.toString("utf8")), "utf8");
  }
  return createHash("sha256").update(buf).digest("hex");
}

function listRelativeFiles(rootDir, baseDir = rootDir, acc = []) {
  if (!existsSync(rootDir)) return acc;
  for (const entry of readdirSync(rootDir, { withFileTypes: true })) {
    const full = join(rootDir, entry.name);
    if (entry.isDirectory()) listRelativeFiles(full, baseDir, acc);
    else acc.push(toForwardSlash(relative(baseDir, full)));
  }
  return acc.sort();
}

export function hashDirectoryTree(dirPath) {
  const files = listRelativeFiles(dirPath);
  const hash = createHash("sha256");
  for (const rel of files) {
    hash.update(`${rel}:${hashFileNormalized(join(dirPath, rel))}\n`);
  }
  return { digest: hash.digest("hex"), files };
}

// คัดลอกโฟลเดอร์ชุดเว็บให้ตรงต้นฉบับทุกไฟล์ และลบไฟล์เก่าที่ต้นฉบับตัดออกแล้ว (กันโฟลเดอร์บทบาทเกินเพดาน 10 ไฟล์ของ Gemini เว็บ)
export function syncDirectoryExact(fromDir, toDir, { dryRun = false } = {}) {
  const srcFiles = listRelativeFiles(fromDir);
  const dstFiles = existsSync(toDir) ? listRelativeFiles(toDir) : [];
  const srcSet = new Set(srcFiles);
  let copiedCount = 0;
  let removedCount = 0;

  for (const rel of srcFiles) {
    const srcPath = join(fromDir, rel);
    const dstPath = join(toDir, rel);
    if (existsSync(dstPath) && hashFileNormalized(srcPath) === hashFileNormalized(dstPath)) continue;
    copiedCount++;
    if (!dryRun) {
      mkdirSync(dirname(dstPath), { recursive: true });
      writeFileSync(dstPath, readFileSync(srcPath));
    }
  }
  for (const rel of dstFiles) {
    if (srcSet.has(rel)) continue;
    removedCount++;
    if (!dryRun) rmSync(join(toDir, rel), { force: true });
  }
  return { copiedCount, removedCount };
}

function withDirectoryBackup(targetDir, actionFn) {
  if (!existsSync(targetDir)) return actionFn();
  const tempRoot = mkdtempSync(join(tmpdir(), "sqt-plugin-bak-"));
  const backupCopy = join(tempRoot, "saved");
  cpSync(targetDir, backupCopy, { recursive: true });
  let ok = false;
  try {
    ok = actionFn();
    return ok;
  } finally {
    // ล้มหรือ throw → คืนของเดิมเสมอ แม้ตัวติดตั้งทิ้งโฟลเดอร์ครึ่ง ๆ ไว้ · คืนไม่สำเร็จให้เก็บสำรองไว้และบอก path
    if (!ok) restoreDirectory(backupCopy, targetDir);
    rmSync(tempRoot, { recursive: true, force: true });
  }
}

function restoreDirectory(backupCopy, targetDir) {
  if (existsSync(targetDir) && hashDirectoryTree(targetDir).digest === hashDirectoryTree(backupCopy).digest) return;
  try {
    rmSync(targetDir, { recursive: true, force: true, maxRetries: 3 });
    cpSync(backupCopy, targetDir, { recursive: true });
  } catch (err) {
    throw new Error(`คืนปลั๊กอินเดิมที่ ${targetDir} ไม่สำเร็จ (${err.message}) · สำรองยังอยู่ที่ ${backupCopy}`);
  }
}

export function resolveTargetIds(rawTargets = "all") {
  const tokens = String(rawTargets || "all")
    .split(",")
    .map((s) => s.trim().toLowerCase().replace(/[\s_]+/g, "-"))
    .filter(Boolean);
  if (!tokens.length) return [...CANONICAL_TARGETS];

  const chosen = [];
  const unknown = [];
  for (const token of tokens) {
    const expanded = TARGET_EXPANSIONS[token];
    if (!expanded) unknown.push(token);
    else {
      for (const id of expanded) {
        if (!chosen.includes(id)) chosen.push(id);
      }
    }
  }
  if (unknown.length) {
    throw new Error(
      `ไม่รู้จักชื่อปลายทาง "${unknown.join(", ")}" — เลือกได้จาก: all, claude-cli, claude-desktop, antigravity, gemini, gemini-cli, gemini-web, kimi, kimi-cli, kimi-desktop, codex, hermes, chatgpt`
    );
  }
  return chosen;
}

export function loadMarketplaceCatalog(repoRoot) {
  const manifestFile = join(repoRoot, ".claude-plugin", "marketplace.json");
  const market = readJsonSafe(manifestFile);
  if (!market || !Array.isArray(market.plugins) || !market.name) {
    throw new Error(`ไม่พบข้อมูล marketplace ใน ${manifestFile} — ต้องรันจากโฟลเดอร์ SQT-Marketplace`);
  }
  // ชุดเล็กใน plugins-lite/ และส่วนเสริมใน extension/ อัปเดตใน Claude Code ด้วย claude plugin update เอง
  const plugins = market.plugins.filter((entry) => !/^\.\/(plugins-lite|extension)\//.test(entry.source ?? "")).map((entry) => {
    const pJson = readJsonSafe(join(repoRoot, "plugins", entry.name, ".claude-plugin", "plugin.json"));
    if (!pJson?.version) {
      throw new Error(`อ่านเลขรุ่นของปลั๊กอิน ${entry.name} จาก plugins/${entry.name}/.claude-plugin/plugin.json ไม่ได้`);
    }
    return { name: entry.name, version: pJson.version };
  });
  return { marketName: market.name, plugins };
}

export function resolveRequestedPlugins(catalogPlugins, rawPlugins = "") {
  const available = catalogPlugins.map((p) => p.name);
  const trimmed = String(rawPlugins || "").trim();
  if (!trimmed || trimmed === "*") return { names: available, explicit: false };

  const wanted = trimmed.split(",").map((s) => s.trim()).filter(Boolean);
  const unknown = wanted.filter((name) => !available.includes(name));
  if (unknown.length) {
    throw new Error(`ไม่พบปลั๊กอิน "${unknown.join(", ")}" — ที่มีในรีโปคือ: ${available.join(", ")}`);
  }
  return { names: [...new Set(wanted)], explicit: true };
}

export function findExecutableOnPath(cmdName, { env = process.env, platform = process.platform } = {}) {
  const pathVar = env.PATH || env.Path || "";
  const dirs = pathVar.split(delimiter).filter(Boolean);
  const exts = platform === "win32" ? [".exe", ".cmd", ".bat", ".com"] : [""];
  for (const dir of dirs) {
    for (const ext of exts) {
      const hasExt = ext && cmdName.toLowerCase().endsWith(ext);
      const candidate = join(dir, hasExt ? cmdName : `${cmdName}${ext}`);
      if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
    }
  }
  return null;
}

function sanitizeBatchEnvToken(token) {
  const text = String(token);
  if (/["\r\n\0]/.test(text)) {
    throw new Error("อาร์กิวเมนต์คำสั่งมีเครื่องหมายคำพูดหรืออักขระขึ้นบรรทัดใหม่ที่ไม่อนุญาต");
  }
  // เพิ่ม \ ท้ายสตริงที่ลงท้ายด้วย \ เพื่อไม่ให้ MSVCRT ของ node.exe ตีความ \" เป็นเครื่องหมายคำพูดหลบ
  return text.replace(/(\\+)$/, "$1$1");
}

// ส่งพาธและอาร์กิวเมนต์ผ่านตัวแปรสภาพแวดล้อมให้ cmd.exe ขยายรอบเดียวในเครื่องหมายคำพูด กัน &, (), ช่องว่าง และ %VAR% ขยายซ้อน
export function runWindowsBatch({ comspec, resolved, args, repoRoot, env }) {
  const childEnv = { ...env, _SQT_BIN: sanitizeBatchEnvToken(resolved) };
  const refs = ['"%_SQT_BIN%"'];
  args.forEach((arg, idx) => {
    const key = `_SQT_ARG_${idx}`;
    childEnv[key] = sanitizeBatchEnvToken(arg);
    refs.push(`"%${key}%"`);
  });
  const commandLine = `"${refs.join(" ")}"`;
  const res = spawnSync(comspec, ["/d", "/s", "/c", commandLine], {
    cwd: repoRoot,
    env: childEnv,
    encoding: "utf8",
    windowsVerbatimArguments: true,
  });
  return { status: res.status ?? 1, stdout: res.stdout ?? "", stderr: res.stderr ?? "" };
}

export function createSystemRunner({ repoRoot, env = process.env, platform = process.platform }) {
  return {
    which(cmdName) {
      return findExecutableOnPath(cmdName, { env, platform });
    },
    exec(cmdName, args) {
      const resolved = findExecutableOnPath(cmdName, { env, platform });
      if (!resolved) return { status: 127, stdout: "", stderr: `ไม่พบคำสั่ง ${cmdName} ใน PATH` };
      const ext = extname(resolved).toLowerCase();
      // Claude ให้เวลา git clone 120 วินาที เครื่องหรือเน็ตช้าไม่พอ แล้ว plugin ค้างรุ่นเก่า (เจอจริง 2026-12-30)
      const withTime = { CLAUDE_CODE_PLUGIN_GIT_TIMEOUT_MS: "600000", ...env };
      if (platform === "win32" && (ext === ".cmd" || ext === ".bat")) {
        return runWindowsBatch({ comspec: env.ComSpec || "cmd.exe", resolved, args, repoRoot, env: withTime });
      }
      const res = spawnSync(resolved, args, { cwd: repoRoot, env: withTime, encoding: "utf8", shell: false });
      return { status: res.status ?? 1, stdout: res.stdout ?? "", stderr: res.stderr ?? "" };
    },
  };
}

function pickCliTargets(wantedNames, installedMap, { installMissing = false, explicitPlugins = false } = {}) {
  if (installMissing || explicitPlugins) return { active: wantedNames, skippedMissing: [] };
  return {
    active: wantedNames.filter((name) => installedMap.has(name)),
    skippedMissing: wantedNames.filter((name) => !installedMap.has(name)),
  };
}

function summarizeBatchStatus({ hasFailure, activeCount, dryRun, changes, extraChanged = false }) {
  if (hasFailure) return "failed";
  if (activeCount === 0) return "skipped";
  if (changes.some((c) => c.action === "remote-behind")) return "remote-behind";
  const moved = extraChanged || changes.some((c) => c.action === "updated" || c.action === "installed" || c.action === "would-update");
  if (!moved) return "up-to-date";
  return dryRun ? "dry-run" : "updated";
}

function syncClaudeGlobalRules({ repoRoot, claudeConfigDir, dryRun, force, log }) {
  const srcFile = join(repoRoot, "scripts", "install", "CLAUDE.global.md");
  if (!existsSync(srcFile)) return { note: "ไม่พบ CLAUDE.global.md", changed: false };
  const destFile = join(claudeConfigDir, "CLAUDE.md");
  const changed = !existsSync(destFile) || hashFileNormalized(srcFile) !== hashFileNormalized(destFile);
  if (!changed && !force) return { note: "CLAUDE.md ตรงแล้ว", changed: false };
  // CLAUDE.md ที่ไม่มีป้ายของชุดนี้เป็นไฟล์ที่ผู้ใช้เขียนเอง ห้ามทับ
  if (existsSync(destFile) && !force && !readFileSync(destFile, "utf8").includes("<!-- sqt-core-rules -->")) {
    return { note: "ไม่ทับ CLAUDE.md ที่ผู้ใช้เขียนเอง (ใส่ --force เพื่อแทนที่ มีไฟล์สำรองให้)", changed: false };
  }
  if (dryRun) return { note: "จะอัปเดต ~/.claude/CLAUDE.md และ statusline", changed: true };

  mkdirSync(claudeConfigDir, { recursive: true });
  if (existsSync(destFile)) copyFileSync(destFile, join(claudeConfigDir, `CLAUDE.md.bak-${stampNow()}`));
  copyFileSync(srcFile, destFile);
  const templatePath = join(repoRoot, "plugins", "superuser", "skills", "superuser", "templates", "statusline.mjs");
  const sl = existsSync(templatePath)
    ? installStatusline({ configDir: claudeConfigDir, template: templatePath, log: () => {} })
    : { action: "skipped" };
  log(`ซิงก์กฎกลางแล้ว → ${destFile} (statusLine: ${sl.action})`);
  return { note: `ซิงก์ CLAUDE.md แล้ว (statusLine: ${sl.action})`, changed: true };
}

function readClaudeInstalledMap(claudeConfigDir, marketName) {
  const data = readJsonSafe(join(claudeConfigDir, "plugins", "installed_plugins.json"), {});
  const entries = data?.plugins && typeof data.plugins === "object" ? data.plugins : {};
  const map = new Map();
  const suffix = `@${marketName}`;
  for (const [key, list] of Object.entries(entries)) {
    if (!key.endsWith(suffix) || !Array.isArray(list) || !list.length) continue;
    map.set(key.slice(0, -suffix.length), { version: list[0].version ?? null, scope: list[0].scope ?? "user" });
  }
  return map;
}

function refreshClaudeMarketplace({ repoRoot, marketName, marketEntry, dryRun, runner, commandsRun, notes }) {
  const args = marketEntry ? ["plugin", "marketplace", "update", marketName] : ["plugin", "marketplace", "add", repoRoot];
  commandsRun.push(`claude ${args.join(" ")}`);
  if (dryRun) return true;
  const ok = runner.exec("claude", args).status === 0;
  if (!ok && marketEntry) notes.push("คำสั่ง claude plugin marketplace update คืนค่าไม่สำเร็จ ตรวจเครือข่ายหรือสิทธิ์ git");
  return ok || Boolean(marketEntry);
}

function updateOneClaudePlugin({ name, wantVer, prev, marketName, sourceKind, claudeConfigDir, dryRun, force, runner, commandsRun }) {
  if (!force && prev?.version === wantVer) {
    return { plugin: name, before: prev.version, after: wantVer, action: "up-to-date" };
  }
  const ref = `${name}@${marketName}`;
  const args = prev ? ["plugin", "update", ref, "-y"] : ["plugin", "install", ref, "--scope", "user", "--yes"];
  commandsRun.push(`claude ${args.join(" ")}`);
  if (dryRun) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: wantVer, action: "would-update" };

  const res = runner.exec("claude", args);
  const afterVer = readClaudeInstalledMap(claudeConfigDir, marketName).get(name)?.version ?? prev?.version ?? null;
  if (res.status !== 0) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: afterVer ?? "ล้มเหลว", action: "failed" };
  if (afterVer && afterVer !== wantVer && sourceKind === "github") {
    return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: afterVer, action: "remote-behind" };
  }
  // คำสั่งคืน 0 แต่เลขรุ่นไม่ขยับ เช่น marketplace แบบ directory ที่ชี้ไป checkout อื่น
  if (afterVer !== wantVer) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: afterVer ?? "ไม่พบหลังติดตั้ง", action: "failed" };
  return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: afterVer ?? wantVer, action: prev ? "updated" : "installed" };
}

function updateClaudeCliTarget(ctx) {
  const { repoRoot, catalog, selection, claudeConfigDir, runner, dryRun, force, installMissing, skipGlobalRules, log } = ctx;
  if (!runner.which("claude")) {
    return {
      target: "claude-cli",
      status: "skipped",
      changes: [],
      notes: ["ไม่พบคำสั่ง claude ใน PATH (ติดตั้งครั้งแรกใช้ scripts/install/install-marketplace.ps1)"],
    };
  }

  const installedBefore = readClaudeInstalledMap(claudeConfigDir, catalog.marketName);
  const { active, skippedMissing } = pickCliTargets(selection.names, installedBefore, { installMissing, explicitPlugins: selection.explicit });
  if (!active.length) {
    return {
      target: "claude-cli",
      status: "skipped",
      changes: [],
      notes: ["ยังไม่ได้ติดตั้งปลั๊กอินของ SQT ใน Claude CLI (เติม --install-missing เพื่อติดตั้ง)"],
    };
  }

  const known = readJsonSafe(join(claudeConfigDir, "plugins", "known_marketplaces.json"), {});
  const marketEntry = known?.[catalog.marketName];
  const notes = [];
  const commandsRun = [];

  const needsWork = active.some((n) => force || installedBefore.get(n)?.version !== catalog.byName.get(n));
  if (needsWork && !refreshClaudeMarketplace({ repoRoot, marketName: catalog.marketName, marketEntry, dryRun, runner, commandsRun, notes })) {
    return { target: "claude-cli", status: "failed", changes: [], notes: ["เพิ่ม marketplace เข้า Claude CLI ไม่สำเร็จ"] };
  }

  // superuser ไปท้ายสุด: plugin สาขาต้องได้ช่วงรุ่นใหม่ก่อน ไม่งั้น Claude Code ข้าม superuser ที่ขึ้นเลขหลัก (4 → 5)
  const ordered = [...active].sort((a, b) => (a === "superuser") - (b === "superuser"));
  const changes = ordered.map((name) =>
    updateOneClaudePlugin({
      name,
      wantVer: catalog.byName.get(name),
      prev: installedBefore.get(name),
      marketName: catalog.marketName,
      sourceKind: marketEntry?.source?.source ?? null,
      claudeConfigDir,
      dryRun,
      force,
      runner,
      commandsRun,
    })
  );

  if (changes.some((c) => c.action === "remote-behind")) {
    notes.push("marketplace ผูกกับ GitHub ซึ่งรุ่นบน GitHub ยังเก่ากว่าโฟลเดอร์นี้ ต้อง git push ก่อนแล้วรันซ้ำ");
  }
  if (skippedMissing.length) notes.push(`ข้ามตัวที่ยังไม่ได้ติดตั้ง ${skippedMissing.length} ตัว (เติม --install-missing เพื่อลงเพิ่ม)`);

  let rulesChanged = false;
  if (!skipGlobalRules) {
    const ruleSync = syncClaudeGlobalRules({ repoRoot, claudeConfigDir, dryRun, force, log });
    notes.push(ruleSync.note);
    rulesChanged = ruleSync.changed;
  }
  if (changes.some((c) => c.action === "updated" || c.action === "installed") || (rulesChanged && !dryRun)) {
    notes.push("พิมพ์ /reload-plugins หรือเปิด Claude Code ใหม่เพื่อให้มีผล");
  }

  const hasFailure = changes.some((c) => c.action === "failed");
  const status = summarizeBatchStatus({ hasFailure, activeCount: active.length, dryRun, changes, extraChanged: rulesChanged });
  return { target: "claude-cli", status, changes, commandsRun, notes };
}

function cleanStaleAgyInstallDirs(agyPluginsDir, { dryRun = false } = {}) {
  if (!existsSync(agyPluginsDir)) return 0;
  let cleaned = 0;
  for (const entry of readdirSync(agyPluginsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || !/^\.install-\d+$/.test(entry.name)) continue;
    cleaned++;
    if (!dryRun) rmSync(join(agyPluginsDir, entry.name), { recursive: true, force: true });
  }
  return cleaned;
}

function readAgyEnabledFlags(runner) {
  const flags = new Map();
  const res = runner.exec("agy", ["plugin", "list", "--json"]);
  if (res.status !== 0 || !res.stdout.trim().startsWith("[")) return flags;
  try {
    for (const item of JSON.parse(res.stdout)) {
      if (typeof item?.name === "string") flags.set(item.name, item.enabled !== false);
    }
  } catch {
    // อ่านสถานะเปิด/ปิดจาก JSON ไม่ได้ ให้ใช้ค่าเริ่มต้น true
  }
  return flags;
}

function readAntigravityInstalledMap(agyPluginsDir, runner) {
  const map = new Map();
  if (!existsSync(agyPluginsDir)) return map;
  const enabledByName = readAgyEnabledFlags(runner);
  for (const entry of readdirSync(agyPluginsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || !entry.name.startsWith("sqt-")) continue;
    const pJson = readJsonSafe(join(agyPluginsDir, entry.name, "plugin.json"));
    if (pJson?.version) {
      map.set(entry.name.slice(4), { version: pJson.version, enabled: enabledByName.get(entry.name) ?? true });
    }
  }
  return map;
}

function executeAgyReinstall({ agyName, distRel, prev, agyPluginsDir, wantVer, runner }) {
  const targetDir = join(agyPluginsDir, agyName);
  return withDirectoryBackup(targetDir, () => {
    if (prev) runner.exec("agy", ["plugin", "uninstall", agyName]);
    const ins = runner.exec("agy", ["plugin", "install", distRel]);
    if (ins.status !== 0) return false;
    if (prev?.enabled === false && runner.exec("agy", ["plugin", "disable", agyName]).status !== 0) {
      return false;
    }
    const afterVer = readJsonSafe(join(targetDir, "plugin.json"))?.version ?? null;
    return afterVer === wantVer;
  });
}

function updateOneAgyPlugin({ name, prev, repoRoot, agyPluginsDir, dryRun, force, runner, commandsRun }) {
  const distManifest = readJsonSafe(join(repoRoot, "dist", "antigravity", name, "plugin.json"));
  if (!distManifest?.version) return { plugin: name, before: prev?.version ?? "—", after: "ไม่พบ dist", action: "failed" };

  const wantVer = distManifest.version;
  if (!force && prev?.version === wantVer) return { plugin: name, before: prev.version, after: wantVer, action: "up-to-date" };

  const agyName = `sqt-${name}`;
  const distRel = `./dist/antigravity/${name}`;
  // ต้องถอนก่อนติดตั้งซ้ำ เพราะถ้า Antigravity IDE เปิดอยู่บน Windows การติดตั้งทับตรงจะติด Access is denied
  if (prev) commandsRun.push(`agy plugin uninstall ${agyName}`);
  commandsRun.push(`agy plugin install ${distRel}`);
  if (prev?.enabled === false) commandsRun.push(`agy plugin disable ${agyName}`);
  if (dryRun) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: wantVer, action: "would-update" };

  const ok = executeAgyReinstall({ agyName, distRel, prev, agyPluginsDir, wantVer, runner });
  const afterVer = readJsonSafe(join(agyPluginsDir, agyName, "plugin.json"))?.version ?? null;
  if (!ok) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: afterVer ?? "ล้มเหลว", action: "failed" };
  return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: afterVer ?? wantVer, action: prev ? "updated" : "installed" };
}

function updateAntigravityTarget(ctx) {
  const { repoRoot, selection, agyPluginsDir, runner, dryRun, force, installMissing } = ctx;
  if (!runner.which("agy")) {
    return { target: "antigravity", status: "skipped", changes: [], notes: ["ไม่พบคำสั่ง agy ใน PATH"] };
  }

  const notes = [];
  const cleaned = cleanStaleAgyInstallDirs(agyPluginsDir, { dryRun });
  if (cleaned > 0) notes.push(`${dryRun ? "จะลบ" : "ลบ"}โฟลเดอร์ค้าง .install-* จำนวน ${cleaned} โฟลเดอร์`);

  const installedBefore = readAntigravityInstalledMap(agyPluginsDir, runner);
  const { active, skippedMissing } = pickCliTargets(selection.names, installedBefore, { installMissing, explicitPlugins: selection.explicit });
  if (!active.length) {
    notes.push("ยังไม่ได้ติดตั้งปลั๊กอิน SQT ใน Antigravity (เติม --install-missing เพื่อติดตั้ง)");
    return { target: "antigravity", status: "skipped", changes: [], notes };
  }

  const commandsRun = [];
  const changes = active.map((name) =>
    updateOneAgyPlugin({ name, prev: installedBefore.get(name), repoRoot, agyPluginsDir, dryRun, force, runner, commandsRun })
  );
  if (skippedMissing.length) notes.push(`ข้ามตัวที่ยังไม่ได้ติดตั้ง ${skippedMissing.length} ตัว (เติม --install-missing เพื่อลงเพิ่ม)`);

  const hasFailure = changes.some((c) => c.action === "failed");
  const status = summarizeBatchStatus({ hasFailure, activeCount: active.length, dryRun, changes });
  return { target: "antigravity", status, changes, commandsRun, notes };
}

function readGeminiCliInstalledMap(geminiExtDir) {
  const map = new Map();
  if (!existsSync(geminiExtDir)) return map;
  for (const entry of readdirSync(geminiExtDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || !entry.name.startsWith("sqt-")) continue;
    const extJson = readJsonSafe(join(geminiExtDir, entry.name, "gemini-extension.json"));
    const metaJson = readJsonSafe(join(geminiExtDir, entry.name, ".gemini-extension-install.json"));
    if (extJson?.version) map.set(entry.name.slice(4), { version: extJson.version, source: metaJson?.source ?? null });
  }
  return map;
}

function restoreGeminiEnablement({ geminiExtDir, extName, enablementBefore, wasInstalled }) {
  if (!wasInstalled || !enablementBefore.hadFile) return;
  const enableFile = join(geminiExtDir, "extension-enablement.json");
  const current = readJsonSafe(enableFile, {});
  if (!current || typeof current !== "object" || Array.isArray(current)) return;

  const hadEntry = Object.prototype.hasOwnProperty.call(enablementBefore.data, extName);
  if (hadEntry && JSON.stringify(current[extName]) !== JSON.stringify(enablementBefore.data[extName])) {
    writeJsonAtomic(enableFile, { ...current, [extName]: enablementBefore.data[extName] });
  } else if (!hadEntry && Object.prototype.hasOwnProperty.call(current, extName)) {
    const next = { ...current };
    delete next[extName];
    writeJsonAtomic(enableFile, next);
  }
}

function recordGeminiDryRunCommands({ prev, sameSource, extName, distRel, commandsRun }) {
  if (prev && sameSource) {
    commandsRun.push(`gemini extensions update ${extName}`);
    return;
  }
  if (prev) commandsRun.push(`gemini extensions uninstall ${extName}`);
  commandsRun.push(`gemini extensions install ${distRel} --consent --skip-settings`);
}

function applyGeminiExtensionUpdate({ extName, distRel, prev, sameSource, wantVer, geminiExtDir, enablementBefore, runner, commandsRun }) {
  const extDir = join(geminiExtDir, extName);
  return withDirectoryBackup(extDir, () => {
    let ok = false;
    if (prev && sameSource) {
      commandsRun.push(`gemini extensions update ${extName}`);
      const upd = runner.exec("gemini", ["extensions", "update", extName]);
      ok = upd.status === 0 && readJsonSafe(join(extDir, "gemini-extension.json"))?.version === wantVer;
    }
    if (!ok) {
      if (prev) {
        commandsRun.push(`gemini extensions uninstall ${extName}`);
        runner.exec("gemini", ["extensions", "uninstall", extName]);
      }
      commandsRun.push(`gemini extensions install ${distRel} --consent --skip-settings`);
      const ins = runner.exec("gemini", ["extensions", "install", distRel, "--consent", "--skip-settings"]);
      const verNow = readJsonSafe(join(extDir, "gemini-extension.json"))?.version;
      ok = ins.status === 0 && verNow === wantVer;
    }
    restoreGeminiEnablement({ geminiExtDir, extName, enablementBefore, wasInstalled: Boolean(prev) });
    return ok;
  });
}

function updateOneGeminiPlugin({ name, prev, repoRoot, geminiExtDir, enablementBefore, dryRun, force, runner, commandsRun }) {
  const distAbs = resolve(repoRoot, "dist", "gemini-cli", name);
  const distManifest = readJsonSafe(join(distAbs, "gemini-extension.json"));
  if (!distManifest?.version) return { plugin: name, before: prev?.version ?? "—", after: "ไม่พบ dist", action: "failed" };

  const wantVer = distManifest.version;
  if (!force && prev?.version === wantVer) return { plugin: name, before: prev.version, after: wantVer, action: "up-to-date" };

  const extName = `sqt-${name}`;
  const distRel = `./dist/gemini-cli/${name}`;
  const sameSource = Boolean(prev?.source && resolve(repoRoot, prev.source).toLowerCase() === distAbs.toLowerCase());

  if (dryRun) {
    recordGeminiDryRunCommands({ prev, sameSource, extName, distRel, commandsRun });
    return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: wantVer, action: "would-update" };
  }

  const ok = applyGeminiExtensionUpdate({
    extName,
    distRel,
    prev,
    sameSource,
    wantVer,
    geminiExtDir,
    enablementBefore,
    runner,
    commandsRun,
  });
  const finalVer = readJsonSafe(join(geminiExtDir, extName, "gemini-extension.json"))?.version ?? null;
  if (!ok) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: finalVer ?? "ล้มเหลว", action: "failed" };
  return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: finalVer ?? wantVer, action: prev ? "updated" : "installed" };
}

function updateGeminiCliTarget(ctx) {
  const { repoRoot, selection, geminiExtDir, runner, dryRun, force, installMissing } = ctx;
  if (!runner.which("gemini")) {
    return { target: "gemini-cli", status: "skipped", changes: [], notes: ["ไม่พบคำสั่ง gemini ใน PATH"] };
  }

  const installedBefore = readGeminiCliInstalledMap(geminiExtDir);
  const { active, skippedMissing } = pickCliTargets(selection.names, installedBefore, { installMissing, explicitPlugins: selection.explicit });
  if (!active.length) {
    return {
      target: "gemini-cli",
      status: "skipped",
      changes: [],
      notes: ["ยังไม่ได้ติดตั้ง extension ของ SQT ใน Gemini CLI (เติม --install-missing เพื่อติดตั้ง)"],
    };
  }

  const enableFile = join(geminiExtDir, "extension-enablement.json");
  const enablementBefore = { hadFile: existsSync(enableFile), data: readJsonSafe(enableFile, {}) ?? {} };
  const commandsRun = [];
  const notes = [];
  const changes = active.map((name) =>
    updateOneGeminiPlugin({
      name,
      prev: installedBefore.get(name),
      repoRoot,
      geminiExtDir,
      enablementBefore,
      dryRun,
      force,
      runner,
      commandsRun,
    })
  );
  if (skippedMissing.length) notes.push(`ข้ามตัวที่ยังไม่ได้ติดตั้ง ${skippedMissing.length} ตัว (เติม --install-missing เพื่อลงเพิ่ม)`);

  const hasFailure = changes.some((c) => c.action === "failed");
  const status = summarizeBatchStatus({ hasFailure, activeCount: active.length, dryRun, changes });
  return { target: "gemini-cli", status, changes, commandsRun, notes };
}

function readKimiInstalledMap(kimiHomeDir) {
  const map = new Map();
  const managedDir = join(kimiHomeDir, "plugins", "managed");
  if (!existsSync(managedDir)) return map;
  for (const entry of readdirSync(managedDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const manifest =
      readJsonSafe(join(managedDir, entry.name, "kimi.plugin.json")) ??
      readJsonSafe(join(managedDir, entry.name, "plugin.json"));
    const rawName = manifest?.name ?? entry.name;
    // ลงไม่จบจะเหลือ sqt-x.backup-… กับ sqt-x-AbC123 ที่ manifest เป็นชื่อเดียวกัน อ่านแล้วได้รุ่นเก่า (เจอจริง 2026-12-29)
    if (entry.name !== rawName) continue;
    const pluginName = rawName.startsWith("sqt-") ? rawName.slice(4) : rawName;
    if (manifest?.version) map.set(pluginName, { version: manifest.version });
  }
  return map;
}

function updateOneKimiPlugin({ name, prev, repoRoot, dryRun, force, runner, commandsRun }) {
  const distManifest = readJsonSafe(join(repoRoot, "dist", "kimi", name, "kimi.plugin.json"));
  if (!distManifest?.version) return { plugin: name, before: prev?.version ?? "—", after: "ไม่พบ dist", action: "failed" };

  const wantVer = distManifest.version;
  if (!force && prev?.version === wantVer) return { plugin: name, before: prev.version, after: wantVer, action: "up-to-date" };

  const distRel = `./dist/kimi/${name}`;
  commandsRun.push(`kimi plugin install ${distRel}`);
  if (dryRun) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: wantVer, action: "would-update" };

  const ok = runner.exec("kimi", ["plugin", "install", distRel]).status === 0;
  if (!ok) return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: "ล้มเหลว", action: "failed" };
  return { plugin: name, before: prev?.version ?? "ยังไม่ติดตั้ง", after: wantVer, action: prev ? "updated" : "installed" };
}

// วางแผนก่อนว่าตัวไหนต้องลง แล้วค่อยแตกตัวติดตั้งของแอปครั้งเดียว
function updateKimiDesktopTarget(ctx) {
  const { repoRoot, selection, kimiDesktop, dryRun, force, installMissing } = ctx;
  const target = "kimi-desktop";
  const skipped = (note) => ({ target, status: "skipped", changes: [], notes: [note] });
  if (!kimiDesktop) return skipped("ไม่พบ Kimi desktop ในเครื่อง (รองรับเฉพาะ Windows)");

  const installedBefore = readKimiInstalledMap(kimiDesktop.pluginHome);
  const { active, skippedMissing } = pickCliTargets(selection.names, installedBefore, { installMissing, explicitPlugins: selection.explicit });
  if (!active.length) return skipped("ยังไม่ได้ติดตั้งปลั๊กอิน SQT ใน Kimi desktop (เติม --install-missing เพื่อติดตั้ง)");

  const planned = active.map((name) =>
    updateOneKimiPlugin({ name, prev: installedBefore.get(name), repoRoot, dryRun: true, force, commandsRun: [] })
  );
  const toInstall = planned.filter((change) => change.action === "would-update");
  if (toInstall.length && !dryRun && kimiDesktop.isRunning()) return skipped("Kimi desktop เปิดอยู่ · ปิดแอปแล้วรันใหม่");

  const distDir = (name) => join(repoRoot, "dist", "kimi", name);
  const { installed: installedDirs, problems } = toInstall.length && !dryRun ? kimiDesktop.install(toInstall.map((change) => distDir(change.plugin))) : { installed: [], problems: [] };
  const changes = planned.map((change) => {
    if (dryRun || change.action !== "would-update") return change;
    if (!installedDirs.includes(distDir(change.plugin))) return { ...change, after: "ล้มเหลว", action: "failed" };
    return { ...change, action: installedBefore.has(change.plugin) ? "updated" : "installed" };
  });
  const notes = skippedMissing.length ? [`ข้ามตัวที่ยังไม่ได้ติดตั้ง ${skippedMissing.length} ตัว (เติม --install-missing เพื่อลงเพิ่ม)`] : [];
  notes.push(...problems);
  const hasFailure = changes.some((change) => change.action === "failed");
  return { target, status: summarizeBatchStatus({ hasFailure, activeCount: active.length, dryRun, changes }), changes, notes };
}

// Codex จดค่าไว้ใน config.toml และเก็บตัว plugin ไว้ที่ plugins/cache/<marketplace>/<plugin>/<รุ่น>
// อ่านไฟล์ตรงเพราะ codex plugin list ใช้เวลาราว 30 วินาที (วัด 2026-12-25)
function readCodexState(codexHomeDir, marketName, pluginNames) {
  const configFile = join(codexHomeDir, "config.toml");
  const toml = existsSync(configFile) ? `\n${normalizeLf(readFileSync(configFile, "utf8"))}\n` : "";
  const readSection = (header) => {
    const start = toml.indexOf(`\n[${header}]\n`);
    return start < 0 ? null : toml.slice(start + header.length + 3).split(/\n(?=\[)/)[0];
  };

  const installed = new Map();
  for (const name of pluginNames) {
    const section = readSection(`plugins."${name}@${marketName}"`);
    if (section === null) continue;
    const cacheDir = join(codexHomeDir, "plugins", "cache", marketName, name);
    const versions = existsSync(cacheDir) ? readdirSync(cacheDir).filter((dir) => /^\d/.test(dir)) : [];
    const newest = versions.sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
    installed.set(name, { version: newest ?? null, enabled: !/^enabled\s*=\s*false/m.test(section) });
  }
  const sourceType = readSection(`marketplaces.${marketName}`)?.match(/^source_type\s*=\s*"(\w+)"/m)?.[1] ?? null;
  return { installed, sourceType };
}

const isNewerVersion = (a, b) => a.localeCompare(b, "en", { numeric: true }) > 0;

function firstErrorLine(result) {
  const lines = `${result.stderr}\n${result.stdout}`.split(/\r?\n/).filter((line) => line.trim() && !line.startsWith("WARNING"));
  return (lines[0] ?? `exit ${result.status}`).trim().slice(0, 300);
}

// คืนข้อความผิดพลาด หรือ "" เมื่อสำเร็จ
function refreshCodexMarketplace({ marketName, sourceType, dryRun, runner, commandsRun }) {
  if (sourceType === "local") return ""; // ชี้โฟลเดอร์ในเครื่องอยู่แล้ว ไม่มีอะไรให้ดาวน์โหลด
  const args = sourceType
    ? ["plugin", "marketplace", "upgrade", marketName]
    : ["plugin", "marketplace", "add", CODEX_MARKET_URL, "--sparse", ".claude-plugin", "--sparse", "plugins"];
  commandsRun.push(`codex ${args.join(" ")}`);
  if (dryRun) return "";
  let problem = "";
  for (let attempt = 1; attempt <= CODEX_DOWNLOAD_TRIES; attempt++) {
    const result = runner.exec("codex", args);
    if (result.status === 0) return "";
    problem = firstErrorLine(result);
    if (!/timed out/i.test(`${result.stderr}${result.stdout}`)) break;
  }
  return problem;
}

function updateCodexTarget(ctx) {
  const { catalog, selection, codexHomeDir, runner, dryRun, force, installMissing } = ctx;
  const target = "codex";
  const skipped = (note) => ({ target, status: "skipped", changes: [], notes: [note] });
  if (!runner.which("codex")) return skipped("ไม่พบคำสั่ง codex ใน PATH");

  const readState = () => readCodexState(codexHomeDir, catalog.marketName, selection.names);
  const { installed, sourceType } = readState();
  const picked = pickCliTargets(selection.names, installed, { installMissing, explicitPlugins: selection.explicit });
  // codex plugin add เปิด plugin ที่ผู้ใช้ปิดไว้กลับมาเอง (ลองจริง 2026-12-25) จึงไม่แตะตัวที่ปิด
  const disabled = picked.active.filter((name) => installed.get(name)?.enabled === false);
  const active = picked.active.filter((name) => !disabled.includes(name));
  const notes = [];
  if (disabled.length) notes.push(`ไม่แตะตัวที่ปิดไว้ใน Codex: ${disabled.join(", ")}`);
  if (!active.length) return skipped(notes[0] ?? "ยังไม่ได้ติดตั้งปลั๊กอิน SQT ใน Codex (เติม --install-missing เพื่อติดตั้ง)");
  if (picked.skippedMissing.length) notes.push(`ข้ามตัวที่ยังไม่ได้ติดตั้ง ${picked.skippedMissing.length} ตัว (เติม --install-missing เพื่อลงเพิ่ม)`);

  const commandsRun = [];
  const planned = active.map((name) => {
    const wantVer = catalog.byName.get(name);
    const current = installed.get(name)?.version;
    if (current && isNewerVersion(current, wantVer)) return { plugin: name, before: current, after: current, action: "up-to-date" };
    return { plugin: name, before: current ?? "ยังไม่ติดตั้ง", after: wantVer, action: !force && current === wantVer ? "up-to-date" : "would-update" };
  });
  if (planned.some((change) => change.after !== catalog.byName.get(change.plugin))) notes.push("Codex มีรุ่นใหม่กว่าโฟลเดอร์นี้อยู่แล้ว ให้ git pull");
  const outdated = planned.filter((change) => change.action === "would-update");
  const problem = outdated.length ? refreshCodexMarketplace({ marketName: catalog.marketName, sourceType, dryRun, runner, commandsRun }) : "";
  if (problem) notes.push(`ดาวน์โหลดรุ่นใหม่ไม่ได้: ${problem}`);

  const changes = planned.map((change) => {
    if (change.action !== "would-update") return change;
    if (problem) return { ...change, after: "ล้มเหลว", action: "failed" };
    const args = ["plugin", "add", `${change.plugin}@${catalog.marketName}`];
    commandsRun.push(`codex ${args.join(" ")}`);
    if (dryRun) return change;

    const result = runner.exec("codex", args);
    const after = readState().installed.get(change.plugin)?.version ?? null;
    const reached = after && !isNewerVersion(change.after, after);
    if (result.status === 0 && reached) return { ...change, after, action: installed.has(change.plugin) ? "updated" : "installed" };
    if (result.status === 0 && after && sourceType !== "local") return { ...change, after, action: "remote-behind" };
    notes.push(`${change.plugin}: ${result.status === 0 ? `ลงแล้วได้รุ่น ${after ?? "ที่อ่านไม่ได้"}` : firstErrorLine(result)}`);
    return { ...change, after: "ล้มเหลว", action: "failed" };
  });
  if (changes.some((change) => change.action === "remote-behind")) notes.push("รุ่นบน GitHub ยังเก่ากว่าโฟลเดอร์นี้ ต้อง git push ก่อนแล้วรันซ้ำ");

  const hasFailure = changes.some((change) => change.action === "failed");
  return { target, status: summarizeBatchStatus({ hasFailure, activeCount: active.length, dryRun, changes }), changes, commandsRun, notes };
}

// Hermes รวม skill ของทุก plugin ไว้โฟลเดอร์เดียวและแทนทั้งชุดทุกครั้ง จึงส่งตัวที่ลงไว้แล้วไปด้วยเสมอ ไม่งั้นตัวที่ไม่ได้เลือกจะหาย
function updateHermesTarget(ctx) {
  const { repoRoot, catalog, selection, hermesHomeDir, dryRun, force, installMissing } = ctx;
  const target = "hermes";
  const skipped = (note) => ({ target, status: "skipped", changes: [], notes: [note] });
  if (!existsSync(hermesHomeDir)) return skipped("ไม่พบ Hermes ในเครื่อง");

  const allNames = catalog.plugins.map((plugin) => plugin.name);
  const recorded = readHermesPlugins(hermesHomeDir);
  // สคริปต์รุ่นแรกไม่ได้จดรายชื่อ และค่าเริ่มต้นของมันคือลงทุกตัว
  const installed = recorded && !Object.keys(recorded).length ? Object.fromEntries(allNames.map((name) => [name, null])) : recorded ?? {};
  const mayAdd = installMissing || selection.explicit;
  // ชุดเล็กไม่อยู่ใน catalog และห้ามปนกับชุดเต็ม จึงอัปเดตเฉพาะตัวที่ลงไว้
  const lite = Object.keys(installed).filter((name) => name.endsWith("-lite"));
  const wanted = lite.length ? lite : allNames.filter((name) => name in installed || (mayAdd && selection.names.includes(name)));
  if (!wanted.length) return skipped("ยังไม่ได้ติดตั้ง skill ของ SQT ใน Hermes (เติม --install-missing เพื่อติดตั้ง)");

  const bundles = join(repoRoot, "dist", "hermes");
  // โหมดจำลองไม่สร้าง dist/ ใหม่ จึงเทียบกับรุ่นใน plugins/ หรือ plugins-lite/ ซึ่งเป็นรุ่นที่รอบจริงจะได้
  const sourceVersion = (name) => readJsonSafe(join(repoRoot, "plugins-lite", name, ".claude-plugin", "plugin.json"))?.version;
  const versions = !dryRun ? bundleVersions(bundles, wanted) : lite.length ? Object.fromEntries(lite.map((name) => [name, sourceVersion(name)])) : Object.fromEntries(catalog.byName);
  const source = lite.length ? "dist/lite" : "dist";
  const planned = wanted.map((name) => {
    const before = name in installed ? installed[name] ?? "ไม่ทราบรุ่น" : "ยังไม่ติดตั้ง";
    if (!versions[name]) return { plugin: name, before, after: `ไม่พบ ${source}`, action: "failed" };
    return { plugin: name, before, after: versions[name], action: !force && before === versions[name] ? "up-to-date" : "would-update" };
  });
  const notes = [];
  const missing = selection.names.filter((name) => !wanted.includes(name));
  if (lite.length) {
    if (mayAdd) notes.push("Hermes นี้ลงชุดเล็ก (-lite) ไว้ จึงอัปเดตเฉพาะชุดเล็ก ไม่ลงชุดเต็มปน");
  } else if (missing.length) notes.push(`ข้ามตัวที่ยังไม่ได้ติดตั้ง ${missing.length} ตัว (เติม --install-missing เพื่อลงเพิ่ม)`);

  if (Object.values(installed).includes(null)) notes.push("รอบก่อนไม่ได้จดว่าลงตัวไหนไว้ จึงลงให้ครบทุกตัว");

  let changes = planned;
  if (!dryRun && planned.some((change) => change.action === "would-update")) {
    const settle = (toResult) => planned.map((change) => (change.action === "would-update" ? { ...change, ...toResult(change) } : change));
    try {
      if (planned.some((change) => change.action === "failed")) throw new Error(`${lite.length ? "dist/lite" : "dist/hermes"} มีไม่ครบทุกตัว จึงยังไม่ลงทั้งชุด`);
      const { kept, backup } = installHermes(bundles, hermesHomeDir, wanted);
      changes = settle((change) => ({ action: change.plugin in installed ? "updated" : "installed" }));
      notes.push("พิมพ์ /reload-skills ใน Hermes");
      if (kept.length) notes.push(`สำรอง skill ที่ถูกเพิ่มหรือแก้ ${kept.length} ตัวไว้ที่ ${toForwardSlash(backup)}`);
    } catch (error) {
      changes = settle(() => ({ after: "ล้มเหลว", action: "failed" }));
      notes.push(error.message);
    }
  }
  const hasFailure = changes.some((change) => change.action === "failed");
  return { target, status: summarizeBatchStatus({ hasFailure, activeCount: wanted.length, dryRun, changes }), changes, notes };
}

function updateKimiTarget(ctx) {
  const { repoRoot, selection, kimiHomeDir, runner, dryRun, force, installMissing } = ctx;
  const distPathText = toForwardSlash(join(repoRoot, "dist", "kimi"));
  if (!runner.which("kimi")) {
    return {
      target: "kimi",
      status: "skipped",
      changes: [],
      notes: [`ไม่พบคำสั่ง kimi ใน PATH · ในหน้าจอ Kimi พิมพ์ /plugins install ${distPathText}/<plugin>`],
    };
  }

  const installedBefore = readKimiInstalledMap(kimiHomeDir);
  const { active, skippedMissing } = pickCliTargets(selection.names, installedBefore, {
    installMissing,
    explicitPlugins: selection.explicit,
  });
  if (!active.length) {
    return {
      target: "kimi",
      status: "skipped",
      changes: [],
      notes: ["ยังไม่ได้ติดตั้งปลั๊กอิน SQT ใน Kimi CLI (เติม --install-missing เพื่อติดตั้ง)"],
    };
  }

  const commandsRun = [];
  const notes = [];
  const changes = active.map((name) =>
    updateOneKimiPlugin({ name, prev: installedBefore.get(name), repoRoot, dryRun, force, runner, commandsRun })
  );
  if (skippedMissing.length) notes.push(`ข้ามตัวที่ยังไม่ได้ติดตั้ง ${skippedMissing.length} ตัว (เติม --install-missing เพื่อลงเพิ่ม)`);

  const hasFailure = changes.some((c) => c.action === "failed");
  const status = summarizeBatchStatus({ hasFailure, activeCount: active.length, dryRun, changes });
  return { target: "kimi", status, changes, commandsRun, notes };
}

function stageDesktopZip({ name, wantVer, prev, repoRoot, syncDir, dryRun, force }) {
  const zipPath = join(repoRoot, "dist", "claude-web", `${name}.zip`);
  if (!existsSync(zipPath)) {
    return { change: { plugin: name, before: prev?.version ?? "—", after: "ไม่พบไฟล์ zip", action: "failed" }, nextEntry: null };
  }
  const sha256 = hashFileNormalized(zipPath);
  const dstZip = syncDir ? join(syncDir, "claude-desktop", `${name}.zip`) : null;
  const missingInSyncDir = Boolean(dstZip && !existsSync(dstZip));
  const changed = force || missingInSyncDir || !prev || prev.sha256 !== sha256 || prev.version !== wantVer;

  if (changed && dstZip && !dryRun) {
    mkdirSync(dirname(dstZip), { recursive: true });
    copyFileSync(zipPath, dstZip);
  }
  let action = "up-to-date";
  if (changed) action = dryRun ? "would-update" : "web-ready";

  return {
    change: { plugin: name, before: prev?.version ?? "ยังไม่เคยบันทึกซิงก์", after: wantVer, action },
    nextEntry: { version: wantVer, sha256 },
  };
}

function resolveWebTargetStatus({ hasError, hasPending, dryRun, autoSynced }) {
  if (hasError) return "failed";
  if (!hasPending) return "up-to-date";
  if (dryRun) return "dry-run";
  if (autoSynced) return "updated";
  return "manual-step";
}

function buildDesktopZipNote({ changedZips, repoRoot, syncDir, dryRun }) {
  if (!changedZips.length) return "ชุด zip ของ Cowork และ claude.ai ตรงกับรอบที่บันทึกซิงก์ไว้แล้ว";
  const srcFolder = toForwardSlash(join(repoRoot, "dist", "claude-web"));
  if (syncDir && dryRun) {
    const targetFolder = toForwardSlash(join(syncDir, "claude-desktop"));
    return `Cowork และแชทบน claude.ai: จะคัดลอกไฟล์ใหม่ (${changedZips.join(", ")}) ไปไว้ที่ ${targetFolder} เพื่อเตรียมอัปโหลด`;
  }
  const activeFolder = syncDir ? toForwardSlash(join(syncDir, "claude-desktop")) : srcFolder;
  return `Cowork และแชทบน claude.ai: อัปโหลดไฟล์ใหม่ (${changedZips.join(", ")}) จาก ${activeFolder} โดยลบตัวเก่าออกก่อน`;
}

function updateClaudeDesktopTarget(ctx) {
  const { repoRoot, catalog, selection, webState, syncDir, dryRun, force, markWebSynced, ranClaudeCli } = ctx;
  const prevZips = webState.claudeDesktopZips ?? {};
  const nextZips = { ...prevZips };
  const changes = [];
  let hasMissingZip = false;

  for (const name of selection.names) {
    const { change, nextEntry } = stageDesktopZip({
      name,
      wantVer: catalog.byName.get(name),
      prev: prevZips[name],
      repoRoot,
      syncDir,
      dryRun,
      force,
    });
    changes.push(change);
    if (!nextEntry) hasMissingZip = true;
    else nextZips[name] = nextEntry;
  }

  const globalRulesFile = join(repoRoot, "scripts", "install", "CLAUDE.global.md");
  const rulesHash = existsSync(globalRulesFile) ? hashFileNormalized(globalRulesFile) : null;
  const rulesChanged = Boolean(rulesHash && (force || webState.claudeDesktopRulesSha256 !== rulesHash));
  if (syncDir && !dryRun && existsSync(globalRulesFile)) {
    mkdirSync(join(syncDir, "claude-desktop"), { recursive: true });
    copyFileSync(globalRulesFile, join(syncDir, "claude-desktop", "CLAUDE.global.md"));
  }
  if (markWebSynced && !dryRun && !hasMissingZip) {
    webState.claudeDesktopZips = nextZips;
    if (rulesHash) webState.claudeDesktopRulesSha256 = rulesHash;
  }

  const changedZips = changes.filter((c) => c.action !== "up-to-date" && c.action !== "failed").map((c) => `${c.plugin}.zip`);
  const notes = [];
  if (ranClaudeCli) {
    notes.push(
      dryRun
        ? "แท็บ Code ใน Claude Desktop ใช้ปลั๊กอินชุดเดียวกับ Claude CLI (จะอัปเดตพร้อมกัน)"
        : "แท็บ Code ใน Claude Desktop ใช้ปลั๊กอินชุดเดียวกับ Claude CLI (ดูผลที่แถว Claude CLI)"
    );
  }
  notes.push(buildDesktopZipNote({ changedZips, repoRoot, syncDir, dryRun }));
  if (rulesChanged) {
    notes.push(`กฎกลางเปลี่ยน: คัดลอก ${toForwardSlash(globalRulesFile)} ไปวางใน Claude Desktop > Settings > Instructions for Claude`);
  }

  const status = resolveWebTargetStatus({
    hasError: hasMissingZip,
    hasPending: Boolean(changedZips.length || rulesChanged),
    dryRun,
    autoSynced: markWebSynced,
  });
  return { target: "claude-desktop", status, changes, changedZips, rulesChanged, notes };
}

function validateRolePack(plugin, role, roleDir) {
  const { digest, files } = hashDirectoryTree(roleDir);
  const instPath = join(roleDir, "instructions.md");
  if (!existsSync(instPath)) return { error: `${plugin}/${role}: ไม่พบ instructions.md` };

  const instChars = normalizeLf(readFileSync(instPath, "utf8")).length;
  if (instChars > MAX_CHAT_WEB_INSTRUCTIONS_CHARS) {
    return { error: `${plugin}/${role}: instructions.md ยาว ${instChars} ตัวอักษร (เกิน ${MAX_CHAT_WEB_INSTRUCTIONS_CHARS})` };
  }
  if (files.length > MAX_CHAT_WEB_FILES_PER_ROLE) {
    return { error: `${plugin}/${role}: มี ${files.length} ไฟล์ (เกินเพดาน ${MAX_CHAT_WEB_FILES_PER_ROLE} ไฟล์)` };
  }
  return { pack: { key: `${plugin}/${role}`, plugin, role, roleDir, sha256: digest, fileCount: files.length } };
}

function inspectChatWebPacks(repoRoot, pluginNames) {
  const packs = [];
  const violations = [];
  for (const plugin of pluginNames) {
    const pluginDir = join(repoRoot, "dist", "chat-web", plugin);
    if (!existsSync(pluginDir)) {
      violations.push(`ไม่พบโฟลเดอร์ dist/chat-web/${plugin}`);
      continue;
    }
    const roles = readdirSync(pluginDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
    for (const role of roles) {
      const checked = validateRolePack(plugin, role, join(pluginDir, role));
      if (checked.error) violations.push(checked.error);
      else packs.push(checked.pack);
    }
  }
  return { packs, violations };
}

function buildChatWebNotes({ targetId, totalPacks, totalChangedRoles, repoRoot, syncDir, dryRun }) {
  if (totalChangedRoles === 0) return [`บทบาททั้ง ${totalPacks} ชุดตรงกับรอบที่บันทึกซิงก์ไว้แล้ว`];
  const srcFolder = toForwardSlash(join(repoRoot, "dist", "chat-web"));
  const dstFolder = syncDir ? toForwardSlash(join(syncDir, "chat-web")) : srcFolder;

  if (targetId === "gemini-web" && syncDir && dryRun) {
    return [`จะซิงก์ ${totalChangedRoles} บทบาทที่เปลี่ยนลง ${dstFolder} (ถ้าผูกกับ Google Drive ตัว skill บน Gemini เว็บจะอัปเดตตามเอง)`];
  }
  if (targetId === "gemini-web" && syncDir) {
    return [`ซิงก์ ${totalChangedRoles} บทบาทที่เปลี่ยนลง ${dstFolder} แล้ว (ถ้าผูกกับ Google Drive ตัว skill บน Gemini เว็บจะอัปเดตตามเอง)`];
  }
  if (targetId === "gemini-web") {
    return [`มี ${totalChangedRoles} บทบาทที่เปลี่ยนใน ${srcFolder} · อัปโหลดโฟลเดอร์บทบาทเข้า Gemini เว็บ หรือส่ง --sync-dir ชี้โฟลเดอร์ Google Drive`];
  }
  if (syncDir && dryRun) {
    return [`จะคัดลอก ${totalChangedRoles} บทบาทที่เปลี่ยนไปยัง ${dstFolder} เพื่อเตรียมนำ instructions.md และไฟล์ใน knowledge/ ไปอัปเดตใน Custom GPT`];
  }
  return [`มี ${totalChangedRoles} บทบาทที่เปลี่ยนใน ${dstFolder} · นำ instructions.md และไฟล์ใน knowledge/ ไปอัปเดตใน Custom GPT ที่ใช้งาน`];
}

function summarizeChatWebPluginChanges({ pluginNames, packs, changedRolesByPlugin, catalog, syncDir, dryRun }) {
  return pluginNames.map((plugin) => {
    const totalRoles = packs.filter((p) => p.plugin === plugin).length;
    const changedList = changedRolesByPlugin.get(plugin) ?? [];
    let action = "up-to-date";
    if (changedList.length) {
      action = dryRun ? "would-update" : syncDir ? "synced-folder" : "web-ready";
    }
    return {
      plugin,
      before: changedList.length ? `เปลี่ยน ${changedList.length}/${totalRoles} บทบาท` : `ตรงครบ ${totalRoles} บทบาท`,
      after: catalog.byName.get(plugin),
      action,
      changedRoles: changedList,
    };
  });
}

function updateChatWebTarget(targetId, ctx) {
  const { repoRoot, catalog, selection, webState, syncDir, dryRun, force, markWebSynced, sharedInspection, syncedChatWebOnce } = ctx;
  const { packs, violations } = sharedInspection;
  if (violations.length) return { target: targetId, status: "failed", changes: [], notes: violations };

  const stateBucketKey = targetId === "chatgpt" ? "chatgptRoles" : "geminiWebRoles";
  const prevRoles = webState[stateBucketKey] ?? {};
  const nextRoles = { ...prevRoles };
  const changedRolesByPlugin = new Map();

  for (const pack of packs) {
    const wantVer = catalog.byName.get(pack.plugin);
    const isChanged = force || !prevRoles[pack.key] || prevRoles[pack.key].sha256 !== pack.sha256;
    nextRoles[pack.key] = { version: wantVer, sha256: pack.sha256 };
    if (isChanged) {
      const list = changedRolesByPlugin.get(pack.plugin) ?? [];
      list.push(pack.role);
      changedRolesByPlugin.set(pack.plugin, list);
    }
    if (syncDir && !syncedChatWebOnce.done) {
      syncDirectoryExact(pack.roleDir, join(syncDir, "chat-web", pack.plugin, pack.role), { dryRun });
    }
  }
  if (syncDir) syncedChatWebOnce.done = true;
  if (markWebSynced && !dryRun) webState[stateBucketKey] = nextRoles;

  const changes = summarizeChatWebPluginChanges({
    pluginNames: selection.names,
    packs,
    changedRolesByPlugin,
    catalog,
    syncDir,
    dryRun,
  });
  const totalChangedRoles = [...changedRolesByPlugin.values()].reduce((n, arr) => n + arr.length, 0);
  const notes = buildChatWebNotes({ targetId, totalPacks: packs.length, totalChangedRoles, repoRoot, syncDir, dryRun });
  const status = resolveWebTargetStatus({
    hasError: false,
    hasPending: totalChangedRoles > 0,
    dryRun,
    autoSynced: Boolean((syncDir && targetId === "gemini-web") || markWebSynced),
  });

  return { target: targetId, status, changes, totalChangedRoles, notes };
}

function writeSyncGuideFile(syncDir, results, repoRoot) {
  const lines = [
    "# สรุปรายการอัปเดตชุดเว็บ (สร้างอัตโนมัติ)",
    "",
    `สร้างเมื่อ: ${new Date().toISOString().slice(0, 19).replace("T", " ")} UTC`,
    `ต้นฉบับ: ${toForwardSlash(repoRoot)}`,
    "",
  ];
  for (const res of results) {
    if (!["claude-desktop", "chatgpt", "gemini-web"].includes(res.target)) continue;
    lines.push(`## ${res.target}`);
    for (const note of res.notes) lines.push(`- ${note}`);
    for (const c of res.changes) {
      if (c.action === "up-to-date") continue;
      const detail = c.changedRoles?.length ? ` (${c.changedRoles.join(", ")})` : "";
      lines.push(`- ${c.plugin}: ${c.before} → v${c.after}${detail}`);
    }
    lines.push("");
  }
  mkdirSync(syncDir, { recursive: true });
  writeFileSync(join(syncDir, "UPDATE-GUIDE.md"), lines.join("\n"), "utf8");
}

const STATUS_LABEL_TH = {
  updated: "อัปเดตแล้ว",
  "up-to-date": "เป็นรุ่นล่าสุด",
  "dry-run": "พร้อมอัปเดต (จำลอง)",
  "manual-step": "เตรียมไฟล์พร้อมอัปโหลด",
  "remote-behind": "รอ push รุ่นใหม่ขึ้น GitHub",
  skipped: "ข้าม",
  failed: "ไม่สำเร็จ",
};

const TARGET_LABEL_TH = {
  "claude-cli": "Claude CLI",
  "claude-desktop": "Claude Desktop",
  antigravity: "Antigravity",
  "gemini-cli": "Gemini CLI",
  kimi: "Kimi CLI",
  "kimi-desktop": "Kimi desktop",
  codex: "Codex",
  hermes: "Hermes",
  chatgpt: "ChatGPT",
  "gemini-web": "Gemini Web",
};

function summarizeChangesCell(changes) {
  if (!changes.length) return "—";
  const moved = changes.filter((c) => c.action !== "up-to-date");
  if (!moved.length) return `ตรงครบ ${changes.length} ปลั๊กอิน`;
  return moved.slice(0, 6).map((c) => `${c.plugin} (${c.before} → ${c.after})`).join(", ");
}

export function formatReportText(report) {
  const lines = [
    `SQT-Marketplace ตัวอัปเดตปลั๊กอิน${report.dryRun ? " [โหมดจำลอง --dry-run]" : ""}`,
    `โฟลเดอร์รีโป: ${toForwardSlash(report.repoRoot)}`,
  ];
  if (report.syncDir) lines.push(`โฟลเดอร์ซิงก์ชุดเว็บ: ${toForwardSlash(report.syncDir)}`);
  lines.push("", "| ปลายทาง | สถานะ | รุ่นที่ตรวจ / เปลี่ยน | หมายเหตุ |", "|---|---|---|---|");
  for (const r of report.results) {
    const label = TARGET_LABEL_TH[r.target] ?? r.target;
    const st = STATUS_LABEL_TH[r.status] ?? r.status;
    lines.push(`| ${label} | ${st} | ${summarizeChangesCell(r.changes)} | ${r.notes.join(" · ") || "—"} |`);
  }
  return lines.join("\n");
}

// ตรวจเร็วในระดับมิลลิวินาทีว่าไฟล์ dist/ ของปลั๊กอินที่เลือกมีอยู่ครบและเลขรุ่นตรงกับ plugins/
export function findDistVersionMismatches(repoRoot, catalog, selectedNames) {
  const mismatches = [];
  for (const name of selectedNames) {
    const wantVer = catalog.byName.get(name);
    const agyVer = readJsonSafe(join(repoRoot, "dist", "antigravity", name, "plugin.json"))?.version;
    const gemVer = readJsonSafe(join(repoRoot, "dist", "gemini-cli", name, "gemini-extension.json"))?.version;
    const kimiVer = readJsonSafe(join(repoRoot, "dist", "kimi", name, "kimi.plugin.json"))?.version;
    const hasZip = existsSync(join(repoRoot, "dist", "claude-web", `${name}.zip`));
    const hasChat = existsSync(join(repoRoot, "dist", "chat-web", name));
    if (agyVer !== wantVer || gemVer !== wantVer || kimiVer !== wantVer || !hasZip || !hasChat) {
      mismatches.push(name);
    }
  }
  // ชุดเล็กไม่อยู่ใน catalog แต่ Hermes ลงจาก dist/lite จึงต้องตรวจด้วย
  const liteRoot = join(repoRoot, "plugins-lite");
  for (const name of existsSync(liteRoot) ? readdirSync(liteRoot) : []) {
    const source = readJsonSafe(join(liteRoot, name, ".claude-plugin", "plugin.json"))?.version;
    const built = readJsonSafe(join(repoRoot, "dist", "lite", "antigravity", name, "plugin.json"))?.version;
    if (source !== built) mismatches.push(name);
  }
  return mismatches;
}

function checkOrBuildDist({ repoRoot, catalog, selectedNames, forceBuild, dryRun, log }) {
  const buildScript = join(repoRoot, "scripts", "build", "build-targets.mjs");
  if (!existsSync(buildScript)) return;
  const stale = findDistVersionMismatches(repoRoot, catalog, selectedNames);
  if (!stale.length && !forceBuild) return;

  const reason = stale.length ? `รุ่นใน dist/ ของ (${stale.join(", ")}) ยังไม่ตรงกับต้นฉบับ` : "ระบุตัวเลือก --build";
  if (dryRun) {
    log(`[จำลอง] จะสร้าง dist/ ใหม่ด้วย node scripts/build/build-targets.mjs (${reason})`);
    return;
  }
  log(`กำลังสร้าง dist/ ใหม่ด้วย build-targets.mjs (${reason}) ...`);
  const built = spawnSync(process.execPath, [buildScript], { cwd: repoRoot, encoding: "utf8" });
  if (built.status !== 0) {
    throw new Error(`สร้าง dist/ ไม่สำเร็จ: ${(built.stderr || built.stdout || "").trim()}`);
  }
}

function pickDefaultKimiHome(homeDir) {
  if (existsSync(join(homeDir, ".kimi-code"))) return join(homeDir, ".kimi-code");
  if (existsSync(join(homeDir, ".kimi"))) return join(homeDir, ".kimi");
  return join(homeDir, ".kimi-code");
}

function resolveSyncDirOption(options, env) {
  if (options.syncDir) return resolve(options.syncDir);
  if (env.SQT_WEB_SYNC_DIR) return resolve(env.SQT_WEB_SYNC_DIR);
  return null;
}

function resolveClientPaths(options, env, homeDir) {
  const claudeConfigDir = resolve(options.claudeConfigDir || env.CLAUDE_CONFIG_DIR || join(homeDir, ".claude"));
  const agyPluginsDir = resolve(options.agyPluginsDir || env.AGY_PLUGINS_DIR || join(homeDir, ".gemini", "config", "plugins"));
  const geminiExtDir = resolve(options.geminiExtDir || env.GEMINI_EXTENSIONS_DIR || join(homeDir, ".gemini", "extensions"));
  const kimiHomeDir = resolve(options.kimiHomeDir || env.KIMI_CODE_HOME || pickDefaultKimiHome(homeDir));
  const codexHomeDir = resolve(options.codexHomeDir || env.CODEX_HOME || join(homeDir, ".codex"));
  const hermesHomeDir = resolve(options.hermesHomeDir || hermesHome(env, process.platform, homeDir));
  const syncDir = resolveSyncDirOption(options, env);
  const defaultStatePath = syncDir ? join(syncDir, ".sqt-web-sync.json") : join(claudeConfigDir, "superuser", "web-sync-state.json");
  const webStateFile = resolve(options.webStateFile || defaultStatePath);
  return { claudeConfigDir, agyPluginsDir, geminiExtDir, kimiHomeDir, codexHomeDir, hermesHomeDir, syncDir, webStateFile };
}

function executeTargetHandlers(targets, baseCtx) {
  const handlers = {
    "claude-cli": () => updateClaudeCliTarget(baseCtx),
    "claude-desktop": () => updateClaudeDesktopTarget(baseCtx),
    antigravity: () => updateAntigravityTarget(baseCtx),
    "gemini-cli": () => updateGeminiCliTarget(baseCtx),
    kimi: () => updateKimiTarget(baseCtx),
    "kimi-desktop": () => updateKimiDesktopTarget(baseCtx),
    codex: () => updateCodexTarget(baseCtx),
    hermes: () => updateHermesTarget(baseCtx),
    chatgpt: () => updateChatWebTarget("chatgpt", baseCtx),
    "gemini-web": () => updateChatWebTarget("gemini-web", baseCtx),
  };
  return targets.map((t) => handlers[t]());
}

export function updateAllPlugins(options = {}) {
  const repoRoot = resolve(options.repoRoot || DEFAULT_REPO_ROOT);
  const homeDir = resolve(options.homeDir || homedir());
  // เมื่อระบุ homeDir จำลองโดยไม่ส่ง env ให้แยกจากตัวแปรสภาพแวดล้อมของเครื่องจริงเพื่อไม่ให้การทดสอบรั่วออกไปแก้ไฟล์จริง
  const env = options.env ?? (options.homeDir ? {} : process.env);
  const dryRun = Boolean(options.dryRun);
  const markWebSynced = Boolean(options.markWebSynced);
  const log = options.log || ((msg) => process.stderr.write(`${msg}\n`));

  const targets = resolveTargetIds(options.targets || "all");
  const catalogRaw = loadMarketplaceCatalog(repoRoot);
  const catalog = {
    marketName: catalogRaw.marketName,
    plugins: catalogRaw.plugins,
    byName: new Map(catalogRaw.plugins.map((p) => [p.name, p.version])),
  };
  const selection = resolveRequestedPlugins(catalog.plugins, options.plugins);

  if (options.checkDist !== false) {
    checkOrBuildDist({ repoRoot, catalog, selectedNames: selection.names, forceBuild: Boolean(options.build), dryRun, log });
  }

  const paths = resolveClientPaths(options, env, homeDir);
  const runner = options.runner || createSystemRunner({ repoRoot, env });
  const webState = readJsonSafe(paths.webStateFile, {}) ?? {};
  const needsChatWeb = targets.includes("chatgpt") || targets.includes("gemini-web");
  const sharedInspection = needsChatWeb ? inspectChatWebPacks(repoRoot, selection.names) : { packs: [], violations: [] };

  const results = executeTargetHandlers(targets, {
    repoRoot,
    catalog,
    selection,
    ...paths,
    kimiDesktop: options.kimiDesktop ?? findKimiDesktop({ homeDir, env }),
    webState,
    runner,
    dryRun,
    force: Boolean(options.force),
    installMissing: Boolean(options.installMissing),
    skipGlobalRules: Boolean(options.skipGlobalRules),
    markWebSynced,
    sharedInspection,
    syncedChatWebOnce: { done: false },
    ranClaudeCli: targets.includes("claude-cli"),
    log,
  });

  const ok = !results.some((r) => r.status === "failed");
  if (paths.syncDir && !dryRun) writeSyncGuideFile(paths.syncDir, results, repoRoot);
  if (markWebSynced && !dryRun && ok) writeJsonAtomic(paths.webStateFile, webState);

  return { ok, dryRun, repoRoot, syncDir: paths.syncDir, targets, plugins: selection.names, results };
}

const BOOLEAN_FLAGS = {
  "--help": "help",
  "-h": "help",
  "--self-test": "selfTest",
  "--dry-run": "dryRun",
  "--force": "force",
  "--install-missing": "installMissing",
  "--skip-global-rules": "skipGlobalRules",
  "--mark-web-synced": "markWebSynced",
  "--build": "build",
  "--json": "json",
};

const VALUE_FLAGS = {
  "--targets": "targets",
  "--plugins": "plugins",
  "--sync-dir": "syncDir",
};

export function parseCliArgs(argv) {
  const opts = {
    targets: "all",
    plugins: "",
    syncDir: "",
    dryRun: false,
    force: false,
    installMissing: false,
    skipGlobalRules: false,
    markWebSynced: false,
    build: false,
    json: false,
    help: false,
    selfTest: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (BOOLEAN_FLAGS[arg]) {
      opts[BOOLEAN_FLAGS[arg]] = true;
      continue;
    }
    const eqIdx = arg.indexOf("=");
    const key = eqIdx > 0 ? arg.slice(0, eqIdx) : arg;
    const prop = VALUE_FLAGS[key];
    if (!prop) throw new Error(`ไม่รู้จักตัวเลือก "${arg}" — ดูวิธีใช้ด้วย --help`);

    const val = eqIdx > 0 ? arg.slice(eqIdx + 1) : argv[i + 1];
    if (!val || (eqIdx < 0 && val.startsWith("-"))) {
      throw new Error(`ตัวเลือก "${key}" ต้องระบุค่าตามหลัง เช่น ${key}=<ค่า>`);
    }
    opts[prop] = val;
    if (eqIdx < 0) i++;
  }
  return opts;
}

const HELP_TEXT = `วิธีใช้: node scripts/install/update-all-plugins.mjs [ตัวเลือก]

อัปเดตปลั๊กอินของ SQT-Marketplace ให้เครื่องมือปลายทางในคำสั่งเดียว:
  claude-cli      Claude Code CLI (~/.claude/plugins + CLAUDE.md + statusline)
  claude-desktop  Claude Desktop (แท็บ Code ร่วมกับ CLI + ชุด zip สำหรับ Cowork/เว็บ)
  antigravity     Google Antigravity IDE และ agy CLI (ถอนก่อนติดตั้งซ้ำ ไม่ติดล็อกไฟล์)
  gemini          Gemini CLI (~/.gemini/extensions) และชุดบทบาทสำหรับ Gemini เว็บ
  kimi            Kimi Code CLI (kimi plugin install จาก dist/kimi/) และ Kimi desktop บน Windows (ปิดแอปก่อน)
  codex           OpenAI Codex CLI (codex plugin add จาก GitHub ลองดาวน์โหลดซ้ำให้เมื่อหมดเวลา)
  hermes          Hermes Agent (รวม skill จาก dist/hermes/ ลงโฟลเดอร์เดียว)
  chatgpt         ชุดบทบาท Custom GPT (dist/chat-web/ พร้อมเทียบแฮชเฉพาะบทบาทที่เปลี่ยน)

ตัวเลือก:
  --targets=<รายการ>     เลือกปลายทาง คั่นด้วยจุลภาค (ค่าเริ่มต้น: all)
  --plugins=<รายการ>     เลือกปลั๊กอิน คั่นด้วยจุลภาค (ค่าเริ่มต้น: ทุกตัวที่ติดตั้งไว้แล้ว)
  --install-missing      ติดตั้งปลั๊กอินที่ยังไม่มีในเครื่องเพิ่มให้ครบ
  --build                บังคับสร้าง dist/ ใหม่จาก plugins/ ก่อนอัปเดต (ถ้ารุ่นไม่ตรงจะสร้างให้อัตโนมัติอยู่แล้ว)
  --sync-dir=<โฟลเดอร์>   คัดลอกชุดเว็บ (zip + chat-web) ที่เปลี่ยนไปยังโฟลเดอร์ซิงก์ เช่น Google Drive
  --mark-web-synced      บันทึกว่าอัปโหลดชุดเว็บรุ่นปัจจุบันขึ้นเว็บแล้ว รอบหน้าแจ้งเฉพาะที่เปลี่ยนใหม่
  --skip-global-rules    ไม่อัปเดต ~/.claude/CLAUDE.md และ statusline
  --force                บังคับติดตั้งซ้ำแม้เลขรุ่นเท่าเดิม
  --dry-run              แสดงสิ่งที่จะทำโดยไม่แก้ไขไฟล์ในเครื่อง
  --json                 พิมพ์ผลลัพธ์เป็น JSON ออกทาง stdout
  --self-test            รันชุดทดสอบตัวเองในโฟลเดอร์ชั่วคราว
  -h, --help             แสดงข้อความนี้

ตัวอย่าง:
  scripts\\update-plugins.cmd --dry-run
  scripts\\update-plugins.cmd
  node scripts/install/update-all-plugins.mjs --targets=claude-cli,antigravity,gemini
  node scripts/install/update-all-plugins.mjs --sync-dir="G:/My Drive/SQT-Plugins" --mark-web-synced
`;

function seedSelfTestFixture(root, write) {
  const fakeRepo = join(root, "repo");
  const fakeHome = join(root, "home");
  const syncDir = join(root, "gdrive");

  write("repo/.claude-plugin/marketplace.json", JSON.stringify({ name: "sqt-marketplace", plugins: [{ name: "superuser" }] }));
  write("repo/plugins/superuser/.claude-plugin/plugin.json", JSON.stringify({ name: "superuser", version: "4.27.0" }));
  write("repo/scripts/install/CLAUDE.global.md", "<!-- sqt-core-rules -->\nglobal v2\n");
  write("repo/plugins/superuser/skills/superuser/templates/statusline.mjs", "console.log('ok');\n");
  write("repo/dist/claude-web/superuser.zip", "PK-fake-zip-v427");
  write("repo/dist/antigravity/superuser/plugin.json", JSON.stringify({ name: "sqt-superuser", version: "4.27.0" }));
  write("repo/dist/gemini-cli/superuser/gemini-extension.json", JSON.stringify({ name: "sqt-superuser", version: "4.27.0" }));
  write("repo/dist/kimi/superuser/kimi.plugin.json", JSON.stringify({ name: "sqt-superuser", version: "4.27.0" }));
  write("repo/dist/chat-web/superuser/reviewer/instructions.md", "review instructions v2\n");
  write("repo/dist/chat-web/superuser/reviewer/knowledge/01-guide.md", "guide v2\n");
  write("gdrive/chat-web/superuser/reviewer/knowledge/99-obsolete.md", "stale\n");

  write("home/.claude/plugins/known_marketplaces.json", JSON.stringify({ "sqt-marketplace": { source: { source: "directory", path: fakeRepo } } }));
  write("home/.claude/plugins/installed_plugins.json", JSON.stringify({ version: 2, plugins: { "superuser@sqt-marketplace": [{ scope: "user", version: "4.26.2" }] } }));
  write("home/.gemini/config/plugins/.install-99999/stale.txt", "x");
  write("home/.gemini/config/plugins/sqt-superuser/plugin.json", JSON.stringify({ name: "sqt-superuser", version: "4.26.2" }));
  write("home/.gemini/extensions/sqt-superuser/gemini-extension.json", JSON.stringify({ name: "sqt-superuser", version: "4.25.2" }));
  write("home/.gemini/extensions/extension-enablement.json", JSON.stringify({ "sqt-superuser": { overrides: ["/custom/*"] } }));
  return { fakeRepo, fakeHome, syncDir };
}

function makeSelfTestRunner(calls, write) {
  return {
    which: (cmd) => (["claude", "agy", "gemini"].includes(cmd) ? `/bin/${cmd}` : null),
    exec: (cmd, args) => {
      calls.push(`${cmd} ${args.join(" ")}`);
      if (cmd === "claude" && args[1] === "update") {
        write("home/.claude/plugins/installed_plugins.json", JSON.stringify({ version: 2, plugins: { "superuser@sqt-marketplace": [{ scope: "user", version: "4.27.0" }] } }));
      }
      if (cmd === "agy" && args[1] === "list") {
        return { status: 0, stdout: JSON.stringify([{ name: "sqt-superuser", enabled: true }]), stderr: "" };
      }
      if (cmd === "agy" && args[1] === "install") {
        write("home/.gemini/config/plugins/sqt-superuser/plugin.json", JSON.stringify({ name: "sqt-superuser", version: "4.27.0" }));
      }
      if (cmd === "gemini" && args[1] === "uninstall") write("home/.gemini/extensions/extension-enablement.json", "{}");
      if (cmd === "gemini" && args[1] === "install") {
        write("home/.gemini/extensions/extension-enablement.json", JSON.stringify({ "sqt-superuser": { overrides: ["/*"] } }));
        write("home/.gemini/extensions/sqt-superuser/gemini-extension.json", JSON.stringify({ name: "sqt-superuser", version: "4.27.0" }));
      }
      return { status: 0, stdout: "", stderr: "" };
    },
  };
}

const NOT_IN_SELF_TEST = ["kimi", "kimi-desktop", "codex", "hermes"];

function runSelfTest() {
  const root = mkdtempSync(join(tmpdir(), "sqt-update-all-selftest-"));
  const write = (rel, content) => {
    const full = join(root, rel);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content, "utf8");
  };

  try {
    const { fakeRepo, fakeHome, syncDir } = seedSelfTestFixture(root, write);
    const calls = [];
    const runner = makeSelfTestRunner(calls, write);
    const common = { repoRoot: fakeRepo, homeDir: fakeHome, env: {}, syncDir, runner, log: () => {} };

    const dry = updateAllPlugins({ ...common, dryRun: true });
    const drySafe =
      calls.filter((c) => !c.includes("list")).length === 0 &&
      existsSync(join(fakeHome, ".gemini/config/plugins/.install-99999")) &&
      !existsSync(join(fakeHome, ".claude/CLAUDE.md")) &&
      dry.results.filter((r) => !NOT_IN_SELF_TEST.includes(r.target)).every((r) => r.status === "dry-run");
    const live = updateAllPlugins({ ...common, markWebSynced: true });
    const second = updateAllPlugins(common);

    const agyUninstallIdx = calls.indexOf("agy plugin uninstall sqt-superuser");
    const agyInstallIdx = calls.indexOf("agy plugin install ./dist/antigravity/superuser");
    const enablementEntry = readJsonSafe(join(fakeHome, ".gemini/extensions/extension-enablement.json"))?.["sqt-superuser"];
    const enablementOk = JSON.stringify(enablementEntry) === JSON.stringify({ overrides: ["/custom/*"] });
    const obsoleteGone = !existsSync(join(syncDir, "chat-web/superuser/reviewer/knowledge/99-obsolete.md"));
    const rulesInstalled = existsSync(join(fakeHome, ".claude/CLAUDE.md")) && existsSync(join(fakeHome, ".claude/superuser/statusline.mjs"));

    const checks = [
      ["ขยายชื่อ gemini เป็น gemini-cli และ gemini-web ครบ", resolveTargetIds("gemini").join(",") === "gemini-cli,gemini-web"],
      ["โหมด --dry-run ไม่รันคำสั่งแก้เครื่องและคืนสถานะจำลองครบทุกปลายทาง", dry.ok && drySafe],
      ["อัปเดต Claude CLI · กฎกลาง · Antigravity · Gemini CLI ขึ้นรุ่น 4.27.0 ครบ", live.ok && rulesInstalled && live.results.find((r) => r.target === "claude-cli")?.status === "updated"],
      ["Antigravity ลบโฟลเดอร์ .install-* และถอนก่อนติดตั้งซ้ำ", !existsSync(join(fakeHome, ".gemini/config/plugins/.install-99999")) && agyUninstallIdx >= 0 && agyUninstallIdx < agyInstallIdx],
      ["Gemini CLI คืนค่า extension-enablement.json ของผู้ใช้ทับค่าเริ่มต้นหลังติดตั้งใหม่", enablementOk],
      ["ซิงก์ชุดเว็บเข้า sync-dir และลบไฟล์ความรู้เก่าที่เลิกใช้แล้ว", obsoleteGone && existsSync(join(syncDir, "UPDATE-GUIDE.md"))],
      ["รันซ้ำหลังอัปเดตและ mark-web-synced รายงานเป็นรุ่นล่าสุดทั้งหมด", second.results.filter((r) => !NOT_IN_SELF_TEST.includes(r.target)).every((r) => r.status === "up-to-date")],
    ];

    let passed = 0;
    for (const [label, ok] of checks) {
      console.log(`  ${ok ? "ผ่าน" : "ไม่ผ่าน"} ${label}`);
      if (ok) passed++;
    }
    console.log(`\nself-test ${passed}/${checks.length} ผ่าน`);
    return passed === checks.length ? 0 : 1;
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

if (process.argv[1] && toForwardSlash(resolve(process.argv[1])).endsWith("/scripts/install/update-all-plugins.mjs")) {
  try {
    const opts = parseCliArgs(process.argv.slice(2));
    if (opts.help) {
      process.stdout.write(HELP_TEXT);
      process.exit(0);
    }
    if (opts.selfTest) process.exit(runSelfTest());

    const report = updateAllPlugins(opts);
    const out = opts.json ? JSON.stringify(report, null, 2) : formatReportText(report);
    process.stdout.write(`${out}\n`);
    process.exit(report.ok ? 0 : 1);
  } catch (err) {
    process.stderr.write(`ข้อผิดพลาด: ${err.message}\n`);
    process.exit(1);
  }
}
