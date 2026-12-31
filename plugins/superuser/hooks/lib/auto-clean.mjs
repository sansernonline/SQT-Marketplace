// Clear finished working space without being told (owner 2026-12-29: "disk เต็มเวลาทำหลาย project พร้อมกัน ผมต้องมาสั่งเคลียร์เอง").
// Session start and the end of a turn start sweep.mjs in the background, a few times a day at most; the next message tells the agent what it did
import { spawn } from "node:child_process";
import { existsSync, statSync, statfsSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readJson } from "./util.mjs";
import { HOMES } from "../../skills/workspace-rules/parts/temp-file-discipline/scripts/work-folder.mjs";

const SWEEP = join(dirname(fileURLToPath(import.meta.url)), "../../skills/workspace-rules/parts/temp-file-discipline/scripts/sweep.mjs");
const HOUR = 36e5, LOW_DISK_GB = 20,   // the same number as sweep.mjs, not imported: that file loads the whole clean-up code, and the hook runs on every message
  WORTH_TELLING = 100 * 1024 ** 2, MAX_NAMED = 5;
const freeGb = (path) => { try { const s = statfsSync(path); return (s.bavail * s.bsize) / 1024 ** 3; } catch { return null; } };
const stampFile = (teamDir) => join(teamDir, "log", "sweep-started");
const resultFile = (teamDir) => join(teamDir, "log", "sweep.json");
const mb = (rows) => Math.round(rows.reduce((sum, r) => sum + r.bytes, 0) / 1024 ** 2);

export function sweepIsDue(root, teamDir, { now = Date.now(), free = freeGb(root) } = {}) {
  if (!HOMES.some((home) => existsSync(join(root, home))) || !existsSync(join(teamDir, "log"))) return false;
  let last = 0;
  try { last = statSync(stampFile(teamDir)).mtimeMs; } catch { /* first time */ }
  return now - last > (free != null && free < LOW_DISK_GB ? HOUR : 6 * HOUR);
}

export function startSweep(root, teamDir) {
  if (!existsSync(SWEEP) || !sweepIsDue(root, teamDir)) return;
  writeFileSync(stampFile(teamDir), "");
  spawn(process.execPath, [SWEEP, root, "--yes"], { detached: true, stdio: "ignore", windowsHide: true }).unref();
}

/** Once per sweep · quiet when nothing went and little is left */
export function sweepNotice(teamDir) {
  const result = readJson(resultFile(teamDir), null);
  if (!result || result.told) return "";
  writeFileSync(resultFile(teamDir), JSON.stringify({ ...result, told: true }));
  const left = result.waiting.filter((r) => r.bytes > 0), isWorthJudging = mb(left) * 1024 ** 2 >= WORTH_TELLING || (result.isLow && left.length > 0);
  if (!result.cleared.length && !isWorthJudging) return "";
  const cleared = result.cleared.length ? ` · cleared ${result.cleared.length} finished item(s), ${mb(result.cleared)} MB: say so in one line of the final answer` : "";
  const judge = isWorthJudging ? ` · ${left.length} folder(s) in .workspace/ (or _to_delete/, its old name) still hold ${mb(left)} MB: ${left.slice(0, MAX_NAMED).map((r) => `${r.name} (${mb([r])} MB, ${r.why})`).join(" · ")} · after the user's request, look inside each; one whose work is finished and merged → clear it yourself with clear-task.mjs (workspace-rules, temp-file-discipline step 10), never ask` : "";
  return `Auto-clean (SuperUser): disk ${result.freeGb == null ? "?" : result.freeGb.toFixed(1)} GB free${result.isLow ? " (low)" : ""}${cleared}${judge}`;
}
