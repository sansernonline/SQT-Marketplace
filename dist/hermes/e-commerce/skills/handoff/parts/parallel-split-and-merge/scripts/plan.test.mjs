// --self-test of plan.mjs · the example in superuser/references/team-roles.md "แบ่งงาน" (split the work) + the wrong cases that must be caught
import { validate, ranks, analyse, render } from "./plan.mjs";
import { toMermaid, toHtml, levels } from "./plan-draw.mjs";
import { actualReport, learnSpeed, predictMoves } from "./plan-actual.mjs";
import { assign, validateAccounts, score, renderAssign } from "./plan-assign.mjs";
import { fileURLToPath } from "node:url";
import { fromStatusLine, fromCodexLine, applyQuota, accountName } from "./quota.mjs";

// mock accounts (size unit = k tokens · speed = k per hour)
const fast = { name: "fast", tool: "claude", speed_k_per_hour: 2, max_parallel: 1, cap_k: 10, reset_in_hours: 5 };
const slow = { name: "slow", tool: "claude", speed_k_per_hour: 1, max_parallel: 1, cap_k: 10, reset_in_hours: 5 };
const NOW = new Date("2026-10-27T00:00:00Z");
const accountCases = (a) => [
  ["accounts ①–④: critical task a gets the fast account · c goes to the free account · quota is reserved at once", (() => { const r = assign(a, [fast, slow]); const of = (id) => r.schedule.find((x) => x.id === id).account; return of("a") === "fast" && of("c") === "slow" && r.accounts.find((x) => x.name === "fast").used === 7; })()],
  ["accounts ②: not enough quota (left < size × 1.2) must wait for the reset · the 2nd task starts at hour 5", (() => { const p = analyse({ tasks: [{ id: "x", size: 2 }, { id: "y", size: 2 }] }); const r = assign(p, [{ name: "one", speed_k_per_hour: 10, cap_k: 3, reset_in_hours: 5 }]); const y = r.schedule.find((s) => s.id === "y"); return y.start === 5 && Math.abs(r.makespan - 5.2) < 1e-9; })()],
  ["accounts ②: a task that names a tool goes only to an account of that tool", (() => { const p = analyse({ tasks: [{ id: "x", size: 1, tool: "codex" }] }); return assign(p, [fast, { ...slow, name: "cx", tool: "codex" }]).schedule[0].account === "cx"; })()],
  ["accounts: a task bigger than the full-bucket quota of every account is reported · an account without speed is reported", validateAccounts([fast], [{ id: "big", size: 20 }]).some((e) => e.includes("big")) && validateAccounts([{ name: "x", cap_k: 1 }], []).some((e) => e.includes("speed_k_per_hour"))],
  ["accounts ③: U is high near a reset · L penalises an overloaded account", (() => { const t = { size: 1 }, base = { left: 5, cap_k: 10, speed_k_per_hour: 1, max_parallel: 2 }; const soon = score({ ...base, resetIn: 0, running: [] }, t, { critical: false, maxSpeed: 1 }), late = score({ ...base, resetIn: 24, running: [] }, t, { critical: false, maxSpeed: 1 }), busy = score({ ...base, resetIn: 0, running: [{}] }, t, { critical: false, maxSpeed: 1 }); return soon.parts.U === 1 && late.parts.U === 0.5 && soon.total > late.total && busy.total < soon.total; })()],
  ["accounts: the markdown table and HTML have a Gantt per account", (() => { const r = assign(a, [fast, slow]); return renderAssign(a, r).includes("| a ออกแบบตาราง | fast |") && toHtml({}, a, null, r).includes("แจกงานข้ามบัญชี"); })()],
  ["quota: status line → % used and reset time · account name from CLAUDE_CONFIG_DIR", (() => { const q = fromStatusLine({ rate_limits: { five_hour: { used_percentage: 40, resets_at: NOW.getTime() / 1000 + 7200 } } }, { CLAUDE_CONFIG_DIR: "C:\\u\\.claude-b" }, NOW); return q.account === ".claude-b" && q.five_hour.used === 40 && fromStatusLine({}, {}, NOW) === null && accountName({ CODEX_HOME: "/h/.codex-2" }, "codex") === ".codex-2"; })()],
  ["quota: Codex token_count line (5-hour window and long window)", (() => { const q = fromCodexLine(JSON.stringify({ timestamp: "t", payload: { type: "token_count", rate_limits: { primary: { used_percent: 30, window_minutes: 300, resets_at: 1 }, secondary: { used_percent: 7, window_minutes: 10080, resets_at: 2 } } } }), "cx"); return q.five_hour.used === 30 && q.week.used === 7; })()],
  ["quota: 40% used → 60k left · a window past its reset counts as full · weekly full leaves 0", (() => { const h = (x) => new Date(NOW.getTime() + x * 3600000).toISOString(); const accs = [{ name: "a", cap_k: 100 }, { name: "b", cap_k: 100 }, { name: "c", cap_k: 100 }]; const out = applyQuota(accs, { accounts: [{ account: "a", five_hour: { used: 40, reset: h(2) } }, { account: "b", five_hour: { used: 90, reset: h(-1) } }, { account: "c", five_hour: { used: 10, reset: h(1) }, week: { used: 100, reset: h(30) } }] }, NOW); return out[0].remaining_k === 60 && out[0].reset_in_hours === 2 && out[1].remaining_k === undefined && out[2].remaining_k === 0 && out[2].reset_in_hours === 30; })()],
  ["accounts: a time step across several quota windows does not go back in time · no task starts before the task it waits for ends", (() => { const p = analyse({ tasks: [{ id: "a", size: 12, tool: "x" }, { id: "d", size: 20, tool: "y" }, { id: "b", size: 7, tool: "x", needs: ["a"] }, { id: "e", size: 7, tool: "x", needs: ["a"] }] }); const r = assign(p, [{ name: "one", tool: "x", speed_k_per_hour: 1, max_parallel: 3, cap_k: 15, window_hours: 5 }, { name: "two", tool: "y", speed_k_per_hour: 1, cap_k: 30, window_hours: 5 }]); const at_ = (id) => r.schedule.find((s) => s.id === id); return ["b", "e"].every((id) => at_(id).start >= at_("a").end - 1e-9); })()],
  ["accounts ②: quota left equal to the size but below size × 1.2 still cannot take it", (() => { const p = analyse({ tasks: [{ id: "x", size: 2 }] }); return assign(p, [{ name: "one", speed_k_per_hour: 10, cap_k: 3, remaining_k: 2, reset_in_hours: 4 }]).schedule[0].start === 4; })()],
  ["accounts ②: a solo task does not overlap other tasks even with several accounts", (() => { const p = analyse({ tasks: [{ id: "x", size: 2 }, { id: "y", size: 2 }, { id: "z", size: 1, solo: true }] }); const r = assign(p, [fast, slow]); const z = r.schedule.find((s) => s.id === "z"); return r.schedule.filter((s) => s.id !== "z").every((s) => s.end <= z.start + 1e-9 || s.start >= z.end - 1e-9); })()],
  ["accounts ③: V has a value only for critical-path tasks", (() => { const acc = { left: 5, cap_k: 10, speed_k_per_hour: 2, max_parallel: 1, resetIn: 5, running: [] }; return score(acc, { size: 1 }, { critical: true, maxSpeed: 2 }).parts.V === 1 && score(acc, { size: 1 }, { critical: false, maxSpeed: 2 }).parts.V === 0; })()],
  ["in progress ⑥: unfinished work is not counted for speed", learnSpeed([{ start: 0, done: false, r: { account: "fast", total_tokens: 4000, duration_ms: 3600000 } }], [fast]).size === 0],
  ["in progress ⑤: enough quota proposes no move · moves only to an account with the matching tool and deducts the target quota", (() => { const est = () => 4000; const p = analyse({ tasks: [{ id: "a", size: 4, tool: "claude" }, { id: "b", size: 4, tool: "claude" }] }); const rows = [{ id: "a", done: false, r: { account: "A" } }, { id: "b", done: false, r: { account: "A" } }]; const accs = (left) => ({ accounts: [{ name: "A", tool: "claude", speed_k_per_hour: 1, cap_k: 20, remaining_k: left }, { name: "B", tool: "claude", speed_k_per_hour: 1, cap_k: 20, remaining_k: 5 }, { name: "C", tool: "codex", speed_k_per_hour: 1, cap_k: 20, remaining_k: 20 }] }); const ok = predictMoves(p, rows, accs(20), est).length === 0; const m = predictMoves(p, rows, accs(1), est); return ok && m.filter((x) => x.to === "B").length === 1 && m.every((x) => x.to !== "C"); })()],
  ["quota: with no account-name variable the name is .claude/.codex · a nearly full long window lowers the usable quota", (() => { const h = (x) => new Date(NOW.getTime() + x * 3600000).toISOString(); const out = applyQuota([{ name: "a", cap_k: 100 }], { accounts: [{ account: "a", five_hour: { used: 10, reset: h(2) }, week: { used: 95, reset: h(50) } }] }, NOW); return accountName({}) === ".claude" && accountName({}, "codex") === ".codex" && Math.abs(out[0].remaining_k - 5) < 1e-9; })()],
  ["quota: with week_cap_k → left = min(5-hour bucket, weekly bucket) in tokens · with no 5-hour window use the weekly bucket", (() => { const h = (x) => new Date(NOW.getTime() + x * 3600000).toISOString(); const out = applyQuota([{ name: "a", cap_k: 100, week_cap_k: 1000 }, { name: "b", cap_k: 100, week_cap_k: 1000 }, { name: "c", cap_k: 100, week_cap_k: 1000 }], { accounts: [{ account: "a", five_hour: { used: 10, reset: h(2) }, week: { used: 95, reset: h(50) } }, { account: "b", five_hour: { used: 50, reset: h(2) }, week: { used: 10, reset: h(50) } }, { account: "c", week: { used: 97, reset: h(50) } }] }, NOW); return Math.abs(out[0].remaining_k - 50) < 1e-9 && Math.abs(out[0].week_left_k - 50) < 1e-9 && out[1].remaining_k === 50 && Math.abs(out[2].remaining_k - 30) < 1e-9; })()],
  ["assignment: weekly bucket nearly empty → a 5-hour reset refills only what the week has left · the next task waits for the weekly reset", (() => { const a = analyse({ name: "w", tasks: [{ id: "a", size: 40, needs: [] }, { id: "b", size: 40, needs: ["a"] }, { id: "c", size: 40, needs: ["b"] }] }); const r = assign(a, [{ name: "x", tool: "claude", speed_k_per_hour: 40, max_parallel: 1, cap_k: 100, window_hours: 5, remaining_k: 100, reset_in_hours: 5, week_cap_k: 1000, week_left_k: 100, week_reset_in_hours: 20 }]); const c = r.schedule.find((s) => s.id === "c"); return r.schedule.length === 3 && c.start >= 20 - 1e-9; })()],
  ["in progress ⑤: a target with quota equal to the size but below size × 1.2 is not chosen", (() => { const p = analyse({ tasks: [{ id: "a", size: 4 }] }); const m = predictMoves(p, [{ id: "a", done: false, r: { account: "A" } }], { accounts: [{ name: "A", speed_k_per_hour: 1, cap_k: 20, remaining_k: 1 }, { name: "B", speed_k_per_hour: 1, cap_k: 20, remaining_k: 4.5 }] }, () => 4000); return m.length === 1 && m[0].to === null; })()],
  ["numbers: a decimal from multiplication does not show as .0 (400 × 0.2 → 80k)", actualReport(a, [{ ts: at(0), step: "design", description: "a: ทำ", async: true, account: "fast" }], { accounts: [{ ...fast, cap_k: 400, remaining_k: 400 * (1 - 0.8) }] }).markdown.includes("| 80k / 400k |")],
  ["in progress ⑥: real speed per account as EMA (set 2 · real 4 → 2.8)", learnSpeed([{ start: 0, done: true, r: { account: "fast", total_tokens: 4000, duration_ms: 3600000 } }], [fast]).get("fast").speed === 2.8],
  ["in progress ⑤✦: not enough quota for pending work → move to the account with the most left, with a handover instruction", (() => { const est = () => 2000; const rows = [{ id: "a", done: false, r: { account: "fast" } }]; const m = predictMoves(a, rows, { accounts: [{ ...fast, remaining_k: 1 }, slow] }, est); const md = actualReport(a, [{ ts: at(0), step: "design", description: "a: ทำ", async: true, account: "fast" }], { accounts: [{ ...fast, remaining_k: 1 }, slow] }).markdown; return m[0].to === "slow" && md.includes("ส่งไม้ให้ slow") && md.includes("handoff/a.md"); })()],
];

const example = { name: "ตัวอย่าง team-roles", tasks: [
  { id: "a", title: "ออกแบบตาราง", size: 2, owns: ["db/schema.sql"], step: "design" },
  { id: "b", title: "เขียน API", size: 3, needs: ["a"], owns: ["src/api.ts"], step: "code" },
  { id: "c", title: "แก้ README", size: 1, owns: ["README.md"] },
  { id: "d", title: "ทดสอบรวม", size: 2, needs: ["b"], step: "test" },
] };
const wide = { tasks: Array.from({ length: 10 }, (_, i) => ({ id: `w${i}`, size: 1 })) };
const diamond = { tasks: [{ id: "a", size: 2 }, { id: "b", size: 3, needs: ["a"] }, { id: "c", size: 5, needs: ["a"] }, { id: "d", size: 1, needs: ["b", "c"] }] };
const layered = { tasks: [{ id: "a", size: 3 }, { id: "b", size: 4, needs: ["a"] }, { id: "c", size: 2, needs: ["b"] }, { id: "d", size: 1, needs: ["a"] },
  { id: "e", size: 2, needs: ["d"] }, { id: "f", size: 1, needs: ["c", "e"] }, { id: "g", size: 1 }] };
// lab format: files as an array · depends_on · exclusive · size S/M/L
const lab = [{ id: "rag1", title: "ตำรา", size: "S" }, { id: "rag2", title: "chunk", size: "M", depends_on: ["rag1"] },
  { id: "k8s", title: "deploy + ทดสอบรวม", size: "L", depends_on: ["rag2"], exclusive: true }];
const at = (m) => new Date(Date.UTC(2026, 9, 27, 3, m)).toISOString();
const runs = [
  { ts: at(0), step: "design", description: "a: ออกแบบตาราง", role: "general-purpose", model: "sonnet", duration_ms: 600000, total_tokens: 2500, verdict: null },
  { ts: at(10), step: "code", description: "b เขียน API", role: "developer", model: "sonnet", duration_ms: 900000, total_tokens: 9000, verdict: null },
  { ts: at(26), step: "review", description: "b: ตรวจ", role: "superuser:reviewer", model: "opus", duration_ms: 60000, verdict: "pass" },
  { ts: at(12), step: "other", description: "ba: ไม่ใช่ชิ้น b", role: "x", model: "y", duration_ms: 1000 },
];
const solo = { tasks: [{ id: "x", size: 2 }, { id: "y", size: 2 }, { id: "z", size: 1, solo: true }] };

export function selfTest() {
  const a = analyse(example);
  const r = ranks(example.tasks);
  const md = render(example, a);
  const w = analyse(wide), wCap = analyse(wide, { agents: 3 });
  const s = analyse(solo);
  const zRun = s.schedule.find((x) => x.id === "z");
  const cases = [
    ["rank a 7 · b 5 · d 2 · c 1", [r.get("a"), r.get("b"), r.get("d"), r.get("c")].join() === "7,5,2,1"],
    ["critical path a → b → d length 7 · total work 8", a.cp.join() === "a,b,d" && a.cpLen === 7 && a.total === 8],
    ["max width 2 · 2 in parallel, minimum time 7, 1.1 times faster, so use 1 sub-agent · one agent takes 8", a.width === 2 && a.lowerBound === 7 && Math.abs(a.parallelSpeedup - 8 / 7) < 1e-9 && a.team === 1 && a.makespan === 8 && md.includes("เวลาต่ำสุดตามสูตร 7k")],
    ["release the highest rank first: a is 1st · c goes last", md.includes("| 1 | a ออกแบบตาราง") && md.includes("| 4 | c แก้ README")],
    ["speedup near 1 time → say why a single agent is used", md.includes("เร็วขึ้นแค่ 1.1 เท่า")],
    ["expected line: ready to use", md.includes("คาด: ลูกทีม 1 · สายวิกฤต 7k · กว้างสุด 2 · เร็วขึ้น 1.0 เท่า")],
    ["k per step multiplies the size (code × 2 → b 6 · rank a 10)", ranks(analyse(example, { k: { code: 2 } }).tasks).get("a") === 10],
    ["width 10 → 8 sub-agents and a dynamic workflow warning", w.width === 10 && w.team === 8 && w.needsWorkflow && render(wide, w).includes("dynamic workflow")],
    ["--agents 3 caps the sub-agents · no workflow warning", wCap.team === 3 && !wCap.needsWorkflow && wCap.makespan === 4],
    ["a solo task does not overlap other tasks", s.schedule.filter((x) => x.id !== "z").every((x) => x.end <= zRun.start || x.start >= zRun.end)],
    ["catch a cycle", validate({ tasks: [{ id: "p", size: 1, needs: ["q"] }, { id: "q", size: 1, needs: ["p"] }] }).some((e) => e.includes("cycle"))],
    ["catch a repeated file owner that do not wait for each other", validate({ tasks: [{ id: "p", size: 1, owns: ["f"] }, { id: "q", size: 1, owns: ["f"] }] }).some((e) => e.includes("own f"))],
    ["a repeated file owner who already wait for each other → passes", validate({ tasks: [{ id: "p", size: 1, owns: ["f"] }, { id: "q", size: 1, owns: ["f"], needs: ["p"] }] }).length === 0],
    ["catch a task that waits for a missing task · duplicate id · size 0", validate({ tasks: [{ id: "p", size: 0, needs: ["zz"] }, { id: "p", size: 1 }] }).length === 3],
    ["the example passes the check", validate(example).length === 0],
    ["lab: array · depends_on · exclusive · S/M/L convert to 20/50/100", (() => { const l = analyse(lab); return validate(lab).length === 0 && l.cpLen === 170 && l.tasks.find((t) => t.id === "k8s").solo === true && render({}, l).includes("L 100k"); })()],
    ["an unknown size label is reported · sizes in the file can change the values", validate([{ id: "x", size: "XL" }])[0].includes("XL") && analyse({ sizes: { S: 5 }, tasks: [{ id: "x", size: "s" }] }).total === 5],
    ["Mermaid: the flowchart has the critical edge ==> and class critical", (() => { const m = toMermaid(a); return m.startsWith("```mermaid\nflowchart LR") && m.includes("n0 ==> n1") && m.includes("n2[") && m.includes("class n0 critical") && !m.includes("class n2 critical"); })()],
    ["Mermaid: a Thai id, and a-b and a_b, do not clash · no self-loop edge", (() => { const m = toMermaid(analyse({ tasks: [{ id: "ก", size: 1 }, { id: "ข", size: 1, needs: ["ก"] }, { id: "a-b", size: 1 }, { id: "a_b", size: 1, needs: ["a-b"] }] })); return m.includes("n0 ==> n1") && m.includes("n2 ==> n3") && !/(n\d+) [-=]+> \1\b/.test(m); })()],
    ["DAG: a parent task is always in a level left of its child · a task with no relations is in the first level", (() => { const l = analyse(layered), lv = levels(l); return l.tasks.every((t) => t.needs.every((n) => lv.get(n) < lv.get(t.id))) && lv.get("g") === 0 && lv.get("d") > lv.get("a"); })()],
    ["DAG: a task off the critical path sits next to the task that waits for it, not piled at the far left (x → z is at level 2, not 0)", (() => { const lv = levels(analyse({ tasks: [{ id: "a", size: 1 }, { id: "b", size: 1, needs: ["a"] }, { id: "c", size: 1, needs: ["b"] }, { id: "x", size: 1 }, { id: "z", size: 1, needs: ["c", "x"] }] })); return lv.get("x") === 2 && lv.get("z") === 3; })()],
    ["actual: the plan has only b · a b-2 run does not count as b (- is not a separator)", actualReport(analyse({ tasks: [{ id: "b", size: 1 }] }), [{ ts: at(0), step: "code", description: "b-2: งานอื่น", async: true, duration_ms: 1000 }]).rows.length === 0],
    ["actual: a b-2 run does not link to task b · use the longest id", (() => { const p = analyse({ tasks: [{ id: "b", size: 1 }, { id: "b-2", size: 1 }] }); const r = actualReport(p, [{ ts: at(0), step: "code", description: "b-2: งานย่อย", async: true, duration_ms: 60000 }]); return r.rows.length === 1 && r.rows[0].label.startsWith("b-2") && r.summary.includes("ยังไม่ได้ปล่อย: b"); })()],
    ["actual: a review that comes first is not counted as work · the verdict is read from the linked reviews · duration 0 counts as done", (() => { const r = actualReport(a, [{ ts: at(0), step: "review", description: "a: ตรวจ", duration_ms: 1000 }, { ts: at(5), step: "design", description: "a: ทำ", async: true, duration_ms: 0, reviews: ["fail"] }]); return r.rows.length === 1 && /\| a \|[^\n]*\| 0 นาที \|[^\n]*\| fail \|/.test(r.markdown); })()],
    ["actual: work waited on starts at ts minus the time used (the hook records ts at the end)", (() => { const r = actualReport(a, [{ ts: at(0), step: "design", description: "a: ทำ", async: true, duration_ms: 60000 }, { ts: at(20), step: "code", description: "b: ทำ", async: false, duration_ms: 600000 }]); return r.markdown.includes("| b | – | – | 10 | 10 นาที |"); })()],
    ["a deep research queue converts to a plan (sub-items · question · size · result file)", (() => { const q = { "งาน": "x", "ข้อย่อย": [{ id: "q1", "คำถาม": "ก", depends_on: [], "ขนาด": "S", "ไฟล์ผล": "r/q1.md" }, { id: "q2", "คำถาม": "ข", depends_on: ["q1"], "ขนาด": "M", "ไฟล์ผล": "r/q2.md" }] }; const p = analyse(q); return validate(q).length === 0 && p.total === 70 && p.tasks[1].owns[0] === "r/q2.md"; })()],
    ["markdown table: a name containing | does not shift the columns", render({}, analyse({ tasks: [{ id: "x", title: "ก|ข", size: 1 }] })).includes("x ก\\|ข")],
    ...accountCases(a),
    ["HTML: has SVG of the DAG and Gantt · escapes text · no undefined/NaN", (() => { const h = toHtml({ name: "<x>" }, a); return (h.match(/<svg /g) ?? []).length === 2 && h.includes("&lt;x&gt;") && !/undefined|NaN/.test(h); })()],
    ["actual: link work by the id at the start of the description · reviews not counted · ba is not confused with b · names tasks not yet released", (() => { const r = actualReport(a, runs); return r.rows.length === 2 && r.markdown.includes("| a | general-purpose | sonnet | 0 | 10 นาที | 2.5k / 2k |") && r.markdown.includes("| b | developer |") && r.summary.includes("ยังไม่ได้ปล่อย: c d") && r.summary.includes("เกินที่ประเมินเกิน 1.5 เท่า: b"); })()],
    ["actual: no work in the log → say how to set the description", actualReport(a, []).markdown.includes("`a: ออกแบบตาราง`")],
    ["HTML with real work: has a 3rd Gantt", (toHtml({}, a, actualReport(a, runs)).match(/<svg /g) ?? []).length === 3],
    ["diamond: rank uses the highest value among waiting tasks, not the sum (a = 2 + 6 = 8)", ranks(diamond.tasks).get("a") === 8 && analyse(diamond).cp.join() === "a,c,d"],
    ["CPM diamond: c and d have float 0 · b has float 2 (earliest start 2, latest 4)", (() => { const c = analyse(diamond).cpm; return c.get("a").float === 0 && c.get("c").float === 0 && c.get("d").float === 0 && c.get("b").early === 2 && c.get("b").late === 4 && c.get("b").float === 2; })()],
    ["CPM multi-level: d e have float 3 · g has float 9 · critical path a b c f has length 10", (() => { const c = analyse(layered).cpm; return ["a", "b", "c", "f"].every((x) => c.get(x).float === 0) && c.get("d").float === 3 && c.get("e").early === 4 && c.get("e").float === 3 && c.get("g").float === 9; })()],
    ["a repeated needs or owns in one task is not reported wrongly", validate({ tasks: [{ id: "p", size: 1, owns: ["f", "f"] }, { id: "q", size: 1, needs: ["p", "p"] }] }).length === 0],
    ["scope: exact coverage passes · a missed item, a repeated item and covers outside scope are reported", (() => { const t = (covers) => ({ id: covers.join(""), size: 1, covers }); const ok = validate({ scope: ["x", "y"], tasks: [t(["x"]), t(["y"])] }); const bad = validate({ scope: ["x", "y", "z"], tasks: [t(["x"]), t(["x", "y"]), t(["w"])] }); return ok.length === 0 && bad.some((e) => e.includes('"z" is covered by no task')) && bad.some((e) => e.includes('"x" is repeated')) && bad.some((e) => e.includes('"w" is not in scope')); })()],
    ["malformed input gives a message that names the task, no crash", validate({ tasks: {} })[0].includes("array") && validate({ tasks: [null] })[0].includes("object") && validate({ tasks: [{ id: "p", size: 1, needs: "a" }] })[0].startsWith("p: needs")],
  ];
  let ok = 0;
  for (const [label, pass] of cases) { console.log(`  ${pass ? "✅" : "❌"} ${label}`); if (pass) ok++; }
  console.log(`\nself-test ${ok}/${cases.length} passed`);
  process.exit(ok === cases.length ? 0 : 1);
}

// when this file is run directly (node plan.test.mjs) it must run the tests, not exit silently with 0
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) selfTest();
