// ── mockup_check: a screen built in a project that has a mockup is compared with it before "done" ──
// Owner 2026-12-24: "บางโปรแกรมที่เขียนมาไม่เหมือน mockup" · in 30 days of transcripts, 32 screen edits in 2 projects
// with a mockup/ folder and mockup_diff.py was never run, although the skills already asked for it.
// Reads facts only: files really edited and result lines mockup_diff.py really printed, by the lead and by its workers
// (their own transcripts). Guessing from the words of a worker's brief gave false blocks (review 2026-12-24).
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const SCREEN_FILE = /\.(?:tsx|jsx|vue|svelte|astro|xaml|axaml|razor|cshtml|html?|css|scss)$|(?:^|[\\/_])(?:screen|page|view|widget|window|dialog)s?(?:\.dart|[\\/][^\\/]*\.dart)$/i;
const NOT_APP_FOLDER = /^(?:mockup|docs|ref|qa|assets|evals)[\\/]/i;   // beside the code folder, at the project root
const NOT_A_SCREEN = /(?:^|[\\/])(?:\.workspace|_to_delete|\.claude|node_modules|dist|build|coverage|emails?|tests?|__tests__)[\\/]|[._](?:test|spec|stories)\.\w+$/i;
const RESULT_LINE = /^(.*) differs [\d.]+%.* dom-issues (?:\d+|skipped) (OK|WORSE)\s*$/gm;   // print_result_line in mockup_diff.py
const NOT_DONE = /(?:ไม่(?:ได้)?|ใกล้|เกือบ|จะ|ถ้า|เมื่อ)\s*(?:เสร็จ|เรียบร้อย|พร้อมใช้)|(?:\bnot|n't|\balmost|\bnearly|\bwill be|\bwhen|\bonce|\bif)\s+(?:yet\s+|quite\s+|fully\s+)?(?:done|finished|complete|completed|implemented|fixed|ready)\b/gi;
const DONE = /เสร็จ|เรียบร้อย|แก้แล้ว|ทำแล้ว|พร้อมใช้|\b(?:done|finished|complete|completed|implemented|fixed|ready)\b/i;
const SKIP_LINE = /(?:^|\n)[\s>*-]*(?:\d+[.)]\s*)?\**(?:ไม่ได้เทียบ mockup|Mockup not compared)\**\s*:\**\s*\S/i;
const MOCKUP_FILE = /\.(?:html?|png|jpe?g|webp)$/i;
const MAX_LEVELS_UP = 8;
const MAX_WORKER_BYTES = 40_000_000;   // about 1.6 s to read (25 MB/s measured 2026-12-24) · a Stop hook gets 10 s for all its gates

// The code folder usually sits beside mockup/, so look in the start folder and each folder above it
function projectWithMockup(startDir) {
  let dir = resolve(startDir);
  for (let level = 0; level < MAX_LEVELS_UP; level++) {
    if (existsSync(join(dir, "mockup"))) return dir;
    if (dirname(dir) === dir) return "";
    dir = dirname(dir);
  }
  return "";
}

function isScreenOfMockupProject(file) {
  if (!SCREEN_FILE.test(file)) return false;
  const project = projectWithMockup(dirname(file));
  if (!project) return false;
  const inProject = relative(project, resolve(file));
  return !NOT_APP_FOLDER.test(inProject) && !NOT_A_SCREEN.test(inProject);
}

const textOf = (block) => typeof block.content === "string" ? block.content : (block.content ?? []).map((part) => part.text ?? "").join("\n");

// "3<tab>../out/a.png" (a log opened with Read, a path from a subfolder) is the picture out/a.png
const pictureKey = (text) => text.replace(/^\s*\d+\t/, "").trim().replace(/\\/g, "/").replace(/^(?:\.{1,2}\/)+/, "");

// One transcript line · isRequest = the person's own message, which starts a new round
export function foldMockup(s, line, isRequest) {
  const isEditResult = Object.keys(s.openEdits ?? {}).some((id) => line.includes(id));
  if (!isRequest && !isEditResult && !/"file_path"|dom-issues|mockup/i.test(line)) return;
  let entry; try { entry = JSON.parse(line); } catch { return; }
  const at = Date.parse(entry.timestamp);
  if (!at) return;
  if (isRequest) { s.askedAt = at; s.comparisons = {}; s.openEdits = {}; }
  if (!Array.isArray(entry.message?.content)) return;
  for (const block of entry.message.content) {
    if (block.type === "text" && entry.message.role === "assistant" && SKIP_LINE.test(block.text ?? "")) s.mockupSkippedAt = at;
    if (block.type === "tool_use" && /^(?:Edit|Write|MultiEdit)$/.test(block.name)) {
      const file = String(block.input?.file_path ?? "");
      if (isScreenOfMockupProject(file)) (s.openEdits ??= {})[block.id] = file;   // counts once its result says it worked
    }
    if (block.type === "tool_result") {
      const file = s.openEdits?.[block.tool_use_id];
      if (file) { delete s.openEdits[block.tool_use_id]; if (!block.is_error) { s.screenEditedAt = at; s.screenFile = file; } }
      for (const [, picture, verdict] of textOf(block).matchAll(RESULT_LINE)) (s.comparisons ??= {})[pictureKey(picture)] = { at, ok: verdict === "OK" };
    }
  }
}

// Workers write to <session>/subagents/agent-*.jsonl beside the lead's <session>.jsonl
// null = too much to read in time. Reading only part could miss a comparison that passed, so the gate then stays silent
function workersSince(transcript, askedAt) {
  const folder = join(transcript.replace(/\.jsonl$/, ""), "subagents");
  if (!existsSync(folder)) return [];
  const files = readdirSync(folder).filter((name) => name.endsWith(".jsonl")).map((name) => ({ path: join(folder, name), stat: statSync(join(folder, name)) }));
  const recent = files.filter((file) => file.stat.mtimeMs >= askedAt);
  if (recent.reduce((bytes, file) => bytes + file.stat.size, 0) > MAX_WORKER_BYTES) return null;
  return recent.map((file) => {
    const s = {};
    try { for (const line of readFileSync(file.path, "utf8").split("\n")) foldMockup(s, line, false); } catch { /* unreadable worker file: judge from the others */ }
    return s;
  });
}

// The lead may name a picture by its full path and a worker by a short one
const samePicture = (a, b) => `/${a}`.endsWith(`/${b}`) || `/${b}`.endsWith(`/${a}`);

function wasCompared(everyone, askedAt, editedAt) {
  const results = everyone.flatMap((s) => Object.entries(s.comparisons ?? {})).map(([picture, result]) => ({ picture, ...result })).filter((r) => r.at >= askedAt);
  const latest = results.filter((r) => !results.some((other) => other.at > r.at && samePicture(other.picture, r.picture)));
  return latest.some((r) => r.at >= editedAt) && latest.every((r) => r.ok);
}

function mockupFileOf(project) {
  const file = readdirSync(join(project, "mockup"), { recursive: true }).map(String).find((name) => MOCKUP_FILE.test(name));
  return file ? join(project, "mockup", file) : "";
}

// A fault here must not switch off the other Stop gates
export function mockupGate(s, answer, transcript, projectDir) {
  try { return mockupReason(s, answer, transcript, projectDir); } catch { return ""; }
}

function mockupReason(s, answer, transcript, projectDir) {
  if (!s.askedAt || s.pending?.length) return "";   // a background worker is still building
  if (!DONE.test(answer.replace(NOT_DONE, "")) || SKIP_LINE.test(answer)) return "";
  if (!(s.screenEditedAt >= s.askedAt) && !projectWithMockup(projectDir)) return "";   // most projects end here, before any worker file is read
  const workers = workersSince(transcript, s.askedAt);
  if (!workers) return "";
  const everyone = [s, ...workers];
  const last = everyone.filter((one) => one.screenEditedAt >= s.askedAt).sort((a, b) => b.screenEditedAt - a.screenEditedAt)[0];
  if (!last || s.mockupSkippedAt >= last.screenEditedAt || wasCompared(everyone, s.askedAt, last.screenEditedAt)) return "";
  const mockup = mockupFileOf(projectWithMockup(dirname(last.screenFile)));
  if (!mockup) return "";
  return `Mockup gate (SuperUser): a screen was changed and the answer says it is done, but after the last change no comparison with ${mockup.replace(/\\/g, "/")} passed, or one is still WORSE — run \`spec-to-code-loop/scripts/mockup_diff.py\` (plugin software-development) with --limit once per changed screen, let it print its result line, fix what differs, and run it again with the same --out · a program that is not a web page: take a screenshot at the mockup's size and pass the PNG as --app · this screen has no mockup, or a difference is on purpose → put the line \`ไม่ได้เทียบ mockup: <reason>\` (in an English reply: \`Mockup not compared: <reason>\`) in the final answer`;
}
