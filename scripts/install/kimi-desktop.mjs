// ลง plugin ใน Kimi desktop ด้วยคำสั่ง kimi-plugin install ที่มากับตัวแอป (แอปไม่ได้วางคำสั่งนี้ไว้ใน PATH)
// ลองจริงกับ Kimi desktop bundle 0.6.3 บน Windows 2026-12-24 · macOS ยังไม่ได้ลอง จึงรองรับเฉพาะ Windows
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { spawnSync } from "node:child_process";

const INSTALLER = join("app", "daimon", "dist", "src", "runner", "cli.js");

export function findKimiDesktop({ homeDir, env = process.env, platform = process.platform }) {
  if (platform !== "win32") return null;
  const localAppData = env.LOCALAPPDATA || join(homeDir, "AppData", "Local");
  const roamingAppData = env.APPDATA || join(homeDir, "AppData", "Roaming");
  const bundle = join(localAppData, "Programs", "Kimi", "resources", "resources", "daimon-bundle.tar.gz");
  const shareDir = join(roamingAppData, "kimi-desktop", "daimon-share");
  if (!existsSync(bundle) || !existsSync(shareDir)) return null;
  return {
    pluginHome: join(shareDir, "daimon", "runtime", "kimi-code", "home"),
    isRunning: () => isKimiDesktopRunning(),
    install: (pluginDirs) => installIntoKimiDesktop({ bundle, shareDir }, pluginDirs),
  };
}

// แอปที่เปิดอยู่เขียนรายการ plugin ไฟล์เดียวกัน · ถามระบบไม่ได้ให้ถือว่าเปิดอยู่ จะได้ไม่เขียนชนกัน
export function isKimiDesktopRunning(run = spawnSync) {
  const listed = run("tasklist.exe", ["/FI", "IMAGENAME eq Kimi.exe", "/NH"], { encoding: "utf8", windowsHide: true });
  return listed.status !== 0 || /^Kimi\.exe/im.test(listed.stdout);
}

function reasonOf(result) {
  return (result.error?.message || result.stderr || result.stdout || `exit ${result.status}`).trim().slice(0, 300);
}

// แตกตัวติดตั้งจากแอป (ราว 70 MB) ครั้งเดียว ลงทุกโฟลเดอร์ที่ส่งมา แล้วลบทิ้ง · คืนโฟลเดอร์ที่ลงสำเร็จ และเหตุผลของตัวที่ไม่สำเร็จ
export function installIntoKimiDesktop({ bundle, shareDir }, pluginDirs, { run = spawnSync, env = process.env } = {}) {
  const unpacked = mkdtempSync(join(tmpdir(), "kimi-installer-"));
  const problems = [];
  try {
    // tar ของ Windows เอง: GNU tar ใน Git Bash อ่าน "C:" เป็นชื่อเครื่องปลายทาง
    const tar = join(env.SystemRoot || "C:\\Windows", "System32", "tar.exe");
    const extracted = run(tar, ["-xzf", bundle, "-C", unpacked, "./app"], { encoding: "utf8", windowsHide: true });
    if (extracted.status !== 0) return { installed: [], problems: [`แตกตัวติดตั้งของ Kimi ไม่ได้: ${reasonOf(extracted)}`] };
    const installed = pluginDirs.filter((dir) => {
      const args = [join(unpacked, INSTALLER), "kimi-plugin", "install", dir, "--share-dir", shareDir, "--json"];
      const result = run(process.execPath, args, { encoding: "utf8", windowsHide: true, timeout: 120_000 });
      const ok = result.status === 0 && /"ok":\s*true/.test(result.stdout);
      if (!ok) problems.push(`${basename(dir)}: ${reasonOf(result)}`);
      return ok;
    });
    return { installed, problems };
  } finally {
    try { rmSync(unpacked, { recursive: true, force: true, maxRetries: 3 }); }
    catch (error) { problems.push(`ลบโฟลเดอร์ชั่วคราว ${unpacked} ไม่ได้ (${error.code}) ลบเองได้`); }
  }
}
