// --self-test: mock logs of 2 projects in tmp → check the numbers in the report, the project rollup, and that nothing is written into a project being read
import { readFileSync, mkdtempSync, mkdirSync, writeFileSync, readdirSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { buildReport, aggregate, costOf } from "./report.mjs";
import { collectProject } from "./collect.mjs";
import { distributionSection, simultaneousGroups, wilson } from "./distribution.mjs";
import { pertByStep, bestOdds, pickOnce, contenders, seeded, betaDraw } from "./choose.mjs";

const SCORECARD = join(dirname(fileURLToPath(import.meta.url)), "scorecard.mjs");
const PRICES = { checked: "test", source: "test", per_mtok: { sonnet: { input: 3, output: 15, cache_read: 0.3, cache_write: 3.75 }, opus: { input: 15, output: 75, cache_read: 1.5, cache_write: 18.75 } } };
const TOKENS = { input: 100, output: 1000, cacheRead: 5000, cacheCreate: 0 };

const at = (minute) => `2026-10-20T10:${String(minute).padStart(2, "0")}:00+07:00`;
const run = (minute, session, role, step, extra = {}) => ({ ts: at(minute), session, event: "run", role, model: "sonnet", lead_model: "claude-opus-5-5", step, tokens: TOKENS, duration_ms: 120000, ...extra });
const review = (minute, session, verdict, round) => run(minute, session, "superuser:reviewer", "review", { model: "opus", verdict, round });

function makeProject(root, name, days) {
  const log = join(root, name, ".claude", "superuser", "log");
  for (const [day, files] of Object.entries(days)) {
    mkdirSync(join(log, day), { recursive: true });
    for (const [file, content] of Object.entries(files)) writeFileSync(join(log, day, file), typeof content === "string" ? content : content.map((l) => JSON.stringify(l)).join("\n") + "\n");
  }
  return [name, log];
}

const spawnLine = { ts: at(5), session: "s9", event: "PostToolUse", agent: "main", model: null, tool: "Agent", target: "Fix bug in login", role: "software-development:developer", role_model: null, spawned_id: "x1" };
const oldDay = { "main.jsonl": [spawnLine, { ts: at(6), session: "s9", event: "UserPromptSubmit", model: "claude-opus-5-5", prompt: "ok" }], "tokens.json": JSON.stringify({ "software-development:developer": { input: 10, output: 20, cacheRead: 30, cacheCreate: 0 } }) };
const newDay = [
  run(0, "s1", "software-development:developer", "code"),
  { ...review(1, "s1", null, null), async: true, spawned_id: "r1", duration_ms: null },
  { ts: at(3), session: "s1", event: "result", spawned_id: "r1", verdict: "pass", round: 1, high: 0, mid: 1, low: 2 },
  { ts: at(4), session: "s1", event: "feedback", user_feedback: "accept" },
  run(10, "s2", "software-development:developer", "code"),
  review(11, "s2", "fail", 1),
  review(13, "s2", "pass", 2),
  { ts: at(14), session: "s2", event: "feedback", user_feedback: "reject" },
  run(20, "s3", "general-purpose", "research", { async: true, tool_use_id: "tu3", tokens: null, duration_ms: null, estimate_tokens: 20000 }),
  { ts: at(25), session: "s3", event: "result", tool_use_id: "tu3", total_tokens: 30000 },
];

const sec = (second, session, extra = {}) => ({ ts: `2026-10-20T10:00:${String(second).padStart(2, "0")}+07:00`, session, event: "run", step: "code", model: "sonnet", effort: null, ...extra });
const spread = (gap) => simultaneousGroups([sec(0, "s1"), sec(gap, "s1")]);
const dist = (runs, expects) => distributionSection(runs, expects).join("\n");

export async function selfTest() {
  const root = mkdtempSync(join(tmpdir(), "scorecard-"));
  const a = makeProject(root, "proj-a", { "2026-10-20": { "runs.jsonl": newDay }, "2026-10-19": oldDay });
  const b = makeProject(root, "proj-b", { "2026-10-20": { "runs.jsonl": [run(0, "s1", "software-development:developer", "code")] } });
  const report = buildReport([a], PRICES);
  const lines = (dir) => readdirSync(dir, { recursive: true }).sort().join();
  const before = lines(join(root, "proj-a"));
  const out = join(root, "out", "rollup.md");
  const cli = (...args) => spawnSync(process.execPath, [SCORECARD, ...args], { encoding: "utf8" });
  const rollup = cli("--rollup", join(root, "proj-a"), join(root, "proj-b"), "--out", out);
  const inside = cli("--rollup", join(root, "proj-a"), "--out", join(root, "proj-a", "r.md"));
  const relative = spawnSync(process.execPath, [SCORECARD, "--rollup", "./proj-a", "--out", "./PROJ-A/r.md"], { encoding: "utf8", cwd: root });
  const pert = pertByStep([10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((n) => ({ step: "code", total_tokens: n * 1000 })))[0];
  const odds = bestOdds([{ model: "good", a: 21, b: 3, cost: 1 }, { model: "bad", a: 3, b: 21, cost: 1 }]);
  const cheap = bestOdds([{ model: "pricey", a: 9, b: 3, cost: 10 }, { model: "cheap", a: 8, b: 4, cost: 1 }]);
  const draws = Array.from({ length: 4000 }, ((r) => () => betaDraw(3, 7, r))(seeded(7)));
  const c = makeProject(root, "proj-c", { "2026-10-20": { "runs.jsonl": [...newDay, { ...run(30, "s4", "software-development:developer", "code"), model: "opus" }, review(31, "s4", "fail", 1)] } });
  const mixed = aggregate(collectProject(c[1], "proj-c").runs, PRICES);
  const withUntried = contenders(mixed, "code", PRICES, ["haiku"]);
  const r1 = collectProject(a[1], "proj-a").runs.find((r) => r.spawned_id === "r1");
  const cases = [
    ["result passes the reviewer's high · mid · low to the task", r1?.high === 0 && r1?.mid === 1 && r1?.low === 2],
    ["PERT: fast P10 10k · middle P50 50k · slow P90 90k · expected (10+200+90)÷6 = 50k · ± (90−10)÷2.56 = 31.25k", pert.o === 10000 && pert.m === 50000 && pert.p === 90000 && pert.mean === 50000 && pert.sd === 31250],
    ["Beta(3,7) drawn 4000 times averages near 0.3", Math.abs(draws.reduce((s, x) => s + x, 0) / draws.length - 0.3) < 0.02],
    ["Thompson: 20/22 passed beats 2/22 with over 95%", odds.rows[0].model === "good" && odds.rows[0].pBest > 0.95],
    ["Thompson divided by price: a similar pass rate but 10 times cheaper wins", cheap.rows[0].model === "cheap"],
    ["--pick returns a model name that is in the list", ["good", "bad"].includes(pickOnce(odds.rows, seeded(3)))],
    ["challengers of the code step: sonnet + opus from review results + haiku, never used, gets Beta(1,1)", withUntried.length === 3 && withUntried.some((c) => c.model === "haiku" && c.a === 1 && c.b === 1)],
    ["the report has the PERT size section and the model-per-step section", report.includes("## ขนาดชิ้นงานจากงานเก่า") && report.includes("## model ต่อขั้น")],
    ["counts tasks per model × step", report.includes("| sonnet | code | 2 |")],
    ["first pass 1 of 2 (round 2 links to the same task)", report.includes("50% (1/2)")],
    ["average fix rounds 0.5 (1 fix round in 2 tasks)", report.includes("| 0.5 |")],
    ["user accepts 1 rejects 1, linked to the task not the reviewer", report.includes("| 1/1 |")],
    ["total cost of 2 tasks = $0.03", report.includes("$0.03")],
    ["value score = 0.5 ÷ 0.0168 = 29.76", report.includes("29.76")],
    ["time of background work comes from the time the result was returned (2.0 minutes)", report.includes("| 2.0 นาที |")],
    ["an old day without runs.jsonl → rough inherit row + label", report.includes("| inherit (claude-opus-5-5) | code | 1 |") && report.includes("1 วันไม่มี runs.jsonl")],
    ["tokens of an old day are an estimate (~)", report.includes("~")],
    ["fewer than 5 samples puts a label on every row", report.split("## การแจกงาน")[0].split("\n").filter((l) => l.startsWith("| ") && !/^\| (model|ขั้น) \|/.test(l) && !l.includes("ตัวอย่างน้อย")).length === 0],
    ["real size per estimate: background work gets tokens from tool_use_id · k = 0.6 + 0.4 × 1.5 = 1.20", report.includes("| research | 1 | 1.20 |")],
    ["no size line in the brief → say there is none yet", buildReport([b], PRICES).includes("ยังไม่มีงานที่ใบสั่งงานมีบรรทัด")],
    ["no price → says no price yet", buildReport([a], null).includes("ยังไม่มีราคา")],
    ["all 3 observations present", (report.match(/^\d\. /gm) ?? []).length === 3],
    ["empty log → says there is no work yet", buildReport([["x", join(root, "none")]], PRICES).includes("ยังไม่มีงานลูกทีม")],
    ["roll up 2 projects: the result file is written, has both names, sonnet code tasks = 3", rollup.status === 0 && existsSync(out) && /proj-a: 2 วัน/.test(readOut(out)) && /proj-b: 1 วัน/.test(readOut(out)) && readOut(out).includes("| sonnet | code | 3 |")],
    ["after the rollup the projects read have no extra file", lines(join(root, "proj-a")) === before],
    ["--out inside a project being read → refused, no file created", inside.status === 1 && !existsSync(join(root, "proj-a", "r.md"))],
    ["win32: relative paths with different case (./proj-a and ./PROJ-A/r.md) → refused", process.platform !== "win32" || relative.status === 1],
  ];
  const team = [sec(0, "s1", { brief_sections: 5 }), sec(1, "s1", { brief_sections: 4, effort: "high" }), sec(2, "s1", { model: "inherit", brief_sections: 3 }), sec(3, "s1"),
    sec(30, "s1", { step: "review" }), sec(31, "s1", { step: "review" })];
  const reviewResults = [{ round: 1, verdict: "pass" }, { round: 1, verdict: null }, { round: 2, verdict: "pass" }];
  const normal = dist(team, { reviewResults, expects: [{ ts: "2026-10-20T09:59:00+07:00", session: "s1", workers: 2 }] });
  const noBrief = dist(team.map(({ brief_sections, ...r }) => r));
  const [lo, hi] = wilson(9, 27);
  cases.push(
    ["distribution normal case: model named 83% · effort 17% · max concurrent 4 · brief 0.80 · first pass 1/2 · empty verdict 1/3 · real ÷ expected 2.00",
      ["83% (5/6)", "17% (1/6)", "| 4 |", "0.80", "50% (1/2)", "1/3", "| 2.00 |"].every((t) => normal.includes(t))],
    ["distribution: empty log → says there is no work to count", dist([]).includes("ยังไม่มีงานลูกทีมให้นับ")],
    ["distribution: no brief_sections field → cannot measure, not 0%", noBrief.includes("วัดไม่ได้ — ต้องมีช่อง brief_sections")],
    ["distribution: ts 5 seconds apart count as simultaneous · 6 seconds apart do not", Math.max(...spread(5)) === 2 && Math.max(...spread(6)) === 1],
    ["distribution: ts 0,4,8,12,16 do not chain into one group (largest group ≤ 2)", Math.max(...simultaneousGroups([0, 4, 8, 12, 16].map((t) => sec(t, "s1")))) <= 2],
    ["distribution: sub-agents ÷ width: 4 at once ÷ width 4 = 1.00 · within the band 1/1", dist(team, { expects: [{ ts: "2026-10-20T09:59:00+07:00", session: "s1", workers: 4, width: 4 }] }).includes("1.00 · 100% (1/1)")],
    ["distribution: no expect → no คาด: line yet · no max width → says there is none yet", dist(team).includes("| คาดแม่นแค่ไหน | ยังไม่มีบรรทัด คาด: |") && normal.includes("ยังไม่มีบรรทัด คาด: ที่มีกว้างสุด")],
    ["cost: writing to the 1-hour cache uses the cache_write_1h price · without that price → the 5-minute price · without a 1-hour part → unchanged", (() => {
      const pr = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "references", "prices.json"), "utf8")).per_mtok["claude-sonnet-5-5"];
      const t = { input: 0, output: 0, cacheRead: 0, cacheCreate: 1e6, cacheCreate1h: 4e5 };
      return pr.cache_write_1h === pr.input * 2 && Math.abs(costOf(t, pr) - (6e5 * pr.cache_write + 4e5 * pr.cache_write_1h) / 1e6) < 1e-9
        && costOf(t, { cache_write: 2.5 }) === 2.5 && costOf({ cacheCreate: 1e6 }, pr) === pr.cache_write;
    })()],
    ["Wilson 95% ของ 9/27 = 19%–52%", Math.round(lo * 100) === 19 && Math.round(hi * 100) === 52],
  );
  rmSync(root, { recursive: true, force: true });
  let ok = 0;
  for (const [label, pass] of cases) { console.log(`  ${pass ? "✅" : "❌"} ${label}`); if (pass) ok++; }
  console.log(`\nself-test ${ok}/${cases.length} passed`);
  process.exit(ok === cases.length ? 0 : 1);
}

const readOut = (file) => readFileSync(file, "utf8");
