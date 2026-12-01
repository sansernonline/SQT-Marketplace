#!/usr/bin/env node
// node plan.mjs <plan.json> [--agents N] [--log <log folder>] [--mermaid] [--html <file>] [--actual] [--json]
//   Plan the task graph: rank · critical path · number of sub-agents · release order · DAG and Gantt drawings (plan-draw.mjs) · compare with actual work from the log (plan-actual.mjs)
// node plan.mjs --self-test
// plan.json: { "name": "...", "max_agents": 6, "tasks": [{ "id": "a", "title": "...", "size": 20, "needs": [], "owns": ["src/db.ts"], "solo": false, "step": "code" }] }
// size = estimated total tokens in thousands (k) or an S/M/L label · also accepts the lab format (depends_on · exclusive · files as an array) · no external library, uses no tokens
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORKFLOW_AT = 8; // above this many at once, offer the user a dynamic workflow to start (parallel-split-and-merge)
const WORTH_PARALLEL = 1.3; // if parallel is faster by less than this, use one agent, because every sub-agent must re-read the context (own setting, not measured)

// label sizes (S/M/L) → tokens in thousands · own setting, not measured · override with the "sizes" field in plan.json, and the k value from the log adjusts it further
export const DEFAULT_SIZES = { S: 20, M: 50, L: 100 };

const isList = (x) => x === undefined || (Array.isArray(x) && x.every((v) => typeof v === "string"));

// deep research mode queue (templates/research-queue.json) → tasks · the question is the title · the result file is the file that task owns (queue keys stay Thai: they are the template's keys)
const fromQueue = (q) => ({ name: q["งาน"], max_agents: q["ลูกทีมสูงสุด"], tasks: q["ข้อย่อย"].map((x) => (x && typeof x === "object"
  ? { id: x.id, title: x["คำถาม"], depends_on: x.depends_on, size: x["ขนาด"], owns: x["ไฟล์ผล"] ? [x["ไฟล์ผล"]] : undefined } : x)) });

// also accepts the lab format: files as an empty array · depends_on instead of needs · exclusive instead of solo · size as an S/M/L label · and the deep research queue file
export function adapt(raw) {
  if (!raw || typeof raw !== "object") return { tasks: null };
  const plan = Array.isArray(raw) ? { tasks: raw } : Array.isArray(raw["ข้อย่อย"]) ? fromQueue(raw) : { ...raw };
  if (!Array.isArray(plan.tasks)) return plan;
  const sizes = { ...DEFAULT_SIZES, ...(plan.sizes ?? {}) };
  plan.tasks = plan.tasks.map((t) => {
    if (!t || typeof t !== "object" || Array.isArray(t)) return t;
    const { depends_on, exclusive, ...rest } = t;
    const label = typeof t.size === "string" ? t.size.trim().toUpperCase() : null;
    return { ...rest, needs: t.needs ?? depends_on, solo: t.solo ?? exclusive, size: label ? sizes[label] ?? t.size : t.size, ...(label ? { sizeLabel: label } : {}) };
  });
  return plan;
}

// drop ids and files repeated within one task · otherwise a repeated needs is counted as a cycle and a repeated owns is reported as clashing with itself
export function normalize(raw) {
  const plan = adapt(raw);
  return { ...plan, tasks: plan.tasks.map((t) => ({ ...t, needs: [...new Set(t.needs ?? [])], owns: [...new Set(t.owns ?? [])] })) };
}

export function validate(raw) {
  const plan = adapt(raw);
  if (!Array.isArray(plan?.tasks)) return ["tasks must be a list (array) of tasks"];
  const bad = plan.tasks.flatMap((t, i) => (t && typeof t === "object" && !Array.isArray(t)
    ? [!isList(t.needs) && `${t.id ?? `task ${i + 1}`}: needs must be a list of ids`, !isList(t.owns) && `${t.id ?? `task ${i + 1}`}: owns must be a list of paths`].filter(Boolean)
    : [`task ${i + 1} must be an object`]));
  if (bad.length) return bad;
  const { tasks } = normalize(plan), errors = [], ids = new Set();
  if (!tasks.length) errors.push("no tasks in tasks");
  for (const t of tasks) {
    if (!t.id) errors.push(`task without an id: ${JSON.stringify(t).slice(0, 60)}`);
    else if (ids.has(t.id)) errors.push(`duplicate id: ${t.id}`);
    ids.add(t.id);
    if (typeof t.size === "string") errors.push(`${t.id}: size "${t.size}" not recognised, use a number or ${Object.keys({ ...DEFAULT_SIZES, ...(plan.sizes ?? {}) }).join("/")}`);
    else if (!(t.size > 0)) errors.push(`${t.id}: size must be greater than 0`);
  }
  for (const t of tasks) for (const n of t.needs ?? []) if (!ids.has(n)) errors.push(`${t.id}: waits for task ${n}, which does not exist`);
  if (errors.length) return errors;
  if (!topoOrder(tasks)) return ["graph has a cycle: tasks wait on each other in a chain that returns to the start"];
  const before = ancestors(tasks);
  const owner = new Map();
  for (const t of tasks) for (const f of t.owns ?? []) (owner.get(f) ?? owner.set(f, []).get(f)).push(t.id);
  for (const [f, list] of owner) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const [a, b] = [list[i], list[j]];
    if (!before.get(a).has(b) && !before.get(b).has(a)) errors.push(`${a} and ${b} both own ${f} but do not wait for each other → make one task wait for the other`);
  }
  return plan.scope === undefined ? errors : [...errors, ...coverage(plan.scope, tasks)];
}

// work scope (optional): every item in scope must be in the covers of exactly one task, no duplicates, none missed
function coverage(scope, tasks) {
  if (!isList(scope)) return ["scope must be a list of scope items (array of strings)"];
  const by = new Map(scope.map((s) => [s, []])), errors = [];
  for (const t of tasks) {
    if (!isList(t.covers)) { errors.push(`${t.id}: covers must be a list of items from scope`); continue; }
    for (const c of new Set(t.covers ?? [])) by.has(c) ? by.get(c).push(t.id) : errors.push(`${t.id}: covers "${c}" is not in scope → add it to scope or fix the name to match`);
  }
  for (const [s, ids] of by) {
    if (!ids.length) errors.push(`scope item "${s}" is covered by no task → put it in the covers of one task`);
    else if (ids.length > 1) errors.push(`scope item "${s}" is repeated in ${ids.join(" and ")} → let only one task cover it`);
  }
  return errors;
}

// order tasks that must be done first, first · returns null when the graph has a cycle
function topoOrder(tasks) {
  const left = new Map(tasks.map((t) => [t.id, (t.needs ?? []).length])), order = [];
  const queue = tasks.filter((t) => !left.get(t.id)).map((t) => t.id);
  while (queue.length) {
    const id = queue.shift(); order.push(id);
    for (const t of tasks) if ((t.needs ?? []).includes(id)) { left.set(t.id, left.get(t.id) - 1); if (!left.get(t.id)) queue.push(t.id); }
  }
  return order.length === tasks.length ? order : null;
}

function ancestors(tasks) {
  const byId = new Map(tasks.map((t) => [t.id, t])), memo = new Map();
  const of = (id) => memo.get(id) ?? memo.set(id, new Set((byId.get(id).needs ?? []).flatMap((n) => [n, ...of(n)]))).get(id);
  for (const t of tasks) of(t.id);
  return memo;
}

// rank = size + the highest rank among tasks that wait for this one · computed from the last task backwards
export function ranks(tasks) {
  const rank = new Map();
  for (const id of topoOrder(tasks).reverse()) {
    const t = tasks.find((x) => x.id === id);
    const next = tasks.filter((x) => (x.needs ?? []).includes(id)).map((x) => rank.get(x.id));
    rank.set(id, t.size + Math.max(0, ...next));
  }
  return rank;
}

// Critical Path Method (CPM): earliest start (forward pass) · latest start = critical path − rank (backward pass) · float = latest − earliest · a task with float 0 is on the critical path
export function slack(tasks, rank) {
  const byId = new Map(tasks.map((t) => [t.id, t])), early = new Map(), end = Math.max(...rank.values());
  for (const id of topoOrder(tasks)) early.set(id, Math.max(0, ...byId.get(id).needs.map((n) => early.get(n) + byId.get(n).size)));
  return new Map(tasks.map((t) => [t.id, { early: early.get(t.id), late: end - rank.get(t.id), float: end - rank.get(t.id) - early.get(t.id) }]));
}

function criticalPath(tasks, rank) {
  const path = [];
  let cur = tasks.filter((t) => !(t.needs ?? []).length).sort((a, b) => rank.get(b.id) - rank.get(a.id))[0];
  while (cur) {
    path.push(cur.id);
    cur = tasks.filter((t) => (t.needs ?? []).includes(cur.id)).sort((a, b) => rank.get(b.id) - rank.get(a.id))[0];
  }
  return path;
}

// simulate the release: ready tasks go in order of highest rank first · a solo task runs when nothing else is running, and nothing else is released meanwhile
export function simulate(tasks, rank, agents) {
  const done = new Set(), running = [], slots = [], out = [];
  let now = 0;
  const ready = () => tasks.filter((t) => !done.has(t.id) && !running.some((r) => r.id === t.id) && !out.some((o) => o.id === t.id)
    && (t.needs ?? []).every((n) => done.has(n))).sort((a, b) => rank.get(b.id) - rank.get(a.id) || a.id.localeCompare(b.id));
  while (done.size < tasks.length) {
    for (const t of ready()) {
      if (running.length >= agents || running.some((r) => r.solo)) break;
      if (t.solo && running.length) break;
      const lane = [...Array(agents).keys()].find((i) => !slots[i]);
      slots[lane] = t.id;
      const run = { id: t.id, solo: Boolean(t.solo), start: now, end: now + t.size, lane: lane + 1 };
      running.push(run); out.push(run);
    }
    const next = Math.min(...running.map((r) => r.end));
    now = next;
    for (const r of running.filter((x) => x.end === next)) { done.add(r.id); slots[r.lane - 1] = null; running.splice(running.indexOf(r), 1); }
  }
  return { makespan: now, schedule: out, width: Math.max(...out.map((o) => out.filter((x) => x.start <= o.start && x.end > o.start).length)) };
}

export function analyse(raw, { agents, k = {} } = {}) {
  const plan = adapt(raw);
  const tasks = normalize(plan).tasks.map((t) => ({ ...t, size: t.size * (k[t.step] ?? 1) }));
  const rank = ranks(tasks), total = tasks.reduce((s, t) => s + t.size, 0);
  const cp = criticalPath(tasks, rank), cpLen = Math.max(...rank.values());
  const width = simulate(tasks, rank, tasks.length).width;
  const cap = agents ?? plan.max_agents ?? Infinity;
  const wide = Math.max(1, Math.min(width, cap, WORKFLOW_AT));
  const parallelMakespan = simulate(tasks, rank, wide).makespan;
  const parallelSpeedup = total / parallelMakespan;
  const team = parallelSpeedup < WORTH_PARALLEL ? 1 : wide;
  const sim = simulate(tasks, rank, team);
  // minimum time = the lower bound by formula · speedup = total work ÷ the time the rank-order simulation actually achieves (at most total work ÷ minimum time)
  return { tasks, rank, cpm: slack(tasks, rank), total, cp, cpLen, width, wide, team, parallelMakespan, parallelSpeedup, lowerBound: Math.max(cpLen, total / wide),
    makespan: sim.makespan, speedup: total / sim.makespan, schedule: sim.schedule, needsWorkflow: width > WORKFLOW_AT && cap > WORKFLOW_AT };
}

// round to 1 decimal first, because 400 × 0.2 gives 80.00000000000001, which would then display as 80.0
const n1 = (x) => { const r = Math.round(x * 10) / 10; return Number.isInteger(r) ? String(r) : r.toFixed(1); };

const cell = (s) => String(s).replace(/\|/g, "\\|");

export function render(plan, a) {
  const bar = (r) => { const scale = 40 / a.makespan; return "·".repeat(Math.round(r.start * scale)) + "█".repeat(Math.max(1, Math.round((r.end - r.start) * scale))); };
  const title = (id) => a.tasks.find((t) => t.id === id).title ?? id;
  const sorted = [...a.schedule].sort((x, y) => x.start - y.start || a.rank.get(y.id) - a.rank.get(x.id));
  return [
    `# แผนกราฟงาน${plan.name ? `: ${plan.name}` : ""}`, "",
    `คาด: ลูกทีม ${a.team} · สายวิกฤต ${n1(a.cpLen)}k · กว้างสุด ${a.width} · เร็วขึ้น ${a.speedup.toFixed(1)} เท่า`, "",
    `- สายวิกฤต: ${a.cp.map(title).join(" → ")} (${n1(a.cpLen)}k)`,
    `- งานรวม ${n1(a.total)}k · ขนาน ${a.wide} ตัว: เวลาต่ำสุดตามสูตร ${n1(a.lowerBound)}k · จำลองปล่อยตาม rank ได้ ${n1(a.parallelMakespan)}k (เร็วขึ้น ${a.parallelSpeedup.toFixed(1)} เท่า)`,
    ...(a.team === 1 && a.wide > 1 ? [`- ปล่อยขนาน ${a.wide} ตัวเร็วขึ้นแค่ ${a.parallelSpeedup.toFixed(1)} เท่า กราฟเกือบเป็นสายเดียว จึงใช้ลูกทีมตัวเดียวทำตาม rank (ชิ้นเล็กนอกสายวิกฤต หัวหน้าทีมทำเองระหว่างรอได้)`] : []),
    ...(a.needsWorkflow ? [`- กว้างเกิน ${WORKFLOW_AT} ชิ้น: เสนอ dynamic workflow ในคำถามตอนเริ่ม ถ้าผู้ใช้ไม่เอา แผนนี้ปล่อยรอบละ ${WORKFLOW_AT} ตาม rank`] : []),
    "", "| ลำดับปล่อย | ชิ้น | ขนาด | rank | เผื่อได้ | รอ | เจ้าของไฟล์ | ลูกทีม | เริ่ม → จบ | ไทม์ไลน์ |", "|---|---|---|---|---|---|---|---|---|---|",
    ...sorted.map((r, i) => { const t = a.tasks.find((x) => x.id === r.id); return `| ${i + 1} | ${cell(`${t.id}${t.title ? ` ${t.title}` : ""}`)}${t.solo ? " (คนเดียว)" : ""} | ${t.sizeLabel ? `${t.sizeLabel} ` : ""}${n1(t.size)}k | ${n1(a.rank.get(t.id))} | ${a.cpm.get(t.id).float ? n1(a.cpm.get(t.id).float) : "0 วิกฤต"} | ${(t.needs ?? []).join(" ") || "–"} | ${(t.owns ?? []).join(" ") || "–"} | ${r.lane} | ${n1(r.start)} → ${n1(r.end)} | \`${bar(r)}\` |`; }),
    "",
  ].join("\n");
}

// k per step from the project log (model-scorecard) · no log → no adjustment
async function factorsFrom(logDir) {
  if (!logDir || !existsSync(logDir)) return {};
  const { collectProject } = await import("../../../../superuser/parts/model-scorecard/scripts/collect.mjs");
  const { sizeFactors } = await import("../../../../superuser/parts/model-scorecard/scripts/report.mjs");
  return Object.fromEntries(sizeFactors(collectProject(logDir, "").runs).map((s) => [s.step, s.k]));
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--self-test") args.selfTest = true;
    else if (argv[i] === "--agents") args.agents = Number(argv[++i]);
    else if (argv[i] === "--log") args.log = argv[++i];
    else if (argv[i] === "--json") args.json = true;
    else if (argv[i] === "--mermaid") args.mermaid = true;
    else if (argv[i] === "--html") args.html = argv[++i];
    else if (argv[i] === "--actual") args.actual = true;
    else if (argv[i] === "--accounts") args.accounts = argv[++i];
    else if (argv[i] === "--quota") args.quota = argv[++i];
    else if (argv[i] === "--now") args.now = argv[++i];
    else args.file = argv[i];
  }
  return args;
}

const USAGE = "Usage: node plan.mjs <plan.json> [--agents N] [--log <log folder>] [--accounts <accounts.json>] [--quota <quota.json>] [--now <ISO time>] [--mermaid] [--html <file.html>] [--actual] [--json]";

async function runsFrom(logDir) {
  if (!existsSync(logDir)) return [];
  const { collectProject } = await import("../../../../superuser/parts/model-scorecard/scripts/collect.mjs");
  return collectProject(logDir, "").runs;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.selfTest) return (await import("./plan.test.mjs")).selfTest();
  if (!args.file || args.html === undefined && process.argv.includes("--html")) { console.error(USAGE); process.exit(1); }
  if (args.agents !== undefined && !(Number.isInteger(args.agents) && args.agents >= 1)) { console.error("--agents must be an integer of at least 1"); process.exit(1); }
  let text;
  try { text = readFileSync(args.file, "utf8"); } catch { console.error(`cannot read file: ${args.file}`); process.exit(1); }
  let raw;
  try { raw = JSON.parse(text); } catch (e) { console.error(`malformed JSON in ${args.file}: ${e.message}`); process.exit(1); }
  if (!raw || typeof raw !== "object") { console.error("the plan file must be an object with tasks, or a list of tasks (array)"); process.exit(1); }
  const plan = adapt(raw);
  if (plan.max_agents != null && !(Number.isInteger(plan.max_agents) && plan.max_agents >= 1)) { console.error("max_agents must be an integer of at least 1"); process.exit(1); }
  const errors = validate(plan);
  if (errors.length) { console.error(errors.map((e) => `- ${e}`).join("\n")); process.exit(1); }
  const logDir = args.log ?? join(".claude", "superuser", "log");
  const k = await factorsFrom(logDir);
  const a = analyse(plan, { agents: args.agents, k });
  if (args.json) return console.log(JSON.stringify({ ...a, rank: Object.fromEntries(a.rank), cpm: Object.fromEntries(a.cpm), k }, null, 2));
  const team = await accountsFrom(args, plan);
  let assigned = null;
  if (team) {
    const { validateAccounts, assign, renderAssign } = await import("./plan-assign.mjs");
    const bad = validateAccounts(team.accounts, a.tasks, team.safety);
    if (bad.length) { console.error(bad.map((e) => `- ${e}`).join("\n")); process.exit(1); }
    assigned = { ...assign(a, team.accounts, team), render: renderAssign };
  }
  const actual = args.actual ? (await import("./plan-actual.mjs")).actualReport(a, await runsFrom(logDir), team) : null;
  const draw = args.mermaid || args.html ? await import("./plan-draw.mjs") : null;
  console.log([render(adapt(plan), a), assigned ? assigned.render(a, assigned) : "", args.mermaid ? draw.toMermaid(a) : "", actual?.markdown ?? ""].filter(Boolean).join("\n"));
  if (args.html) { writeFileSync(args.html, draw.toHtml(adapt(plan), a, actual, assigned)); console.log(`wrote drawing ${args.html}`); }
}

// LLM accounts for spreading work across accounts: the accounts field in the plan, or the --accounts file (same shape as templates/accounts.json) · --quota fills in the remaining quota from quota.mjs
async function accountsFrom(args, plan) {
  // --now sets the time used for the quota calculation so examples and tests give the same result every time · omitted = real time
  const now = args.now ? new Date(args.now) : new Date();
  if (Number.isNaN(now.getTime())) { console.error(`--now must be an ISO time, e.g. 2026-10-27T09:00:00Z`); process.exit(1); }
  let src = plan.accounts ? { accounts: plan.accounts, weights: plan.weights, safety: plan.safety } : null;
  if (args.accounts) {
    try { const j = JSON.parse(readFileSync(args.accounts, "utf8")); src = Array.isArray(j) ? { accounts: j } : j; }
    catch (e) { console.error(`cannot read accounts file: ${args.accounts} (${e.message})`); process.exit(1); }
  }
  if (!src) return null;
  if (args.quota) {
    let snap;
    try { snap = JSON.parse(readFileSync(args.quota, "utf8")); } catch (e) { console.error(`cannot read quota file: ${args.quota} (${e.message})`); process.exit(1); }
    const { applyQuota } = await import("./quota.mjs");
    src = { ...src, accounts: applyQuota(src.accounts, snap, now) };
  }
  return { ...src, now: now.getTime() };
}

// no top-level await, because plan.test.mjs imports this file back; with await they would wait on each other forever
if (process.argv[1]?.endsWith("plan.mjs")) main().catch((e) => { console.error(e.message); process.exit(1); });
