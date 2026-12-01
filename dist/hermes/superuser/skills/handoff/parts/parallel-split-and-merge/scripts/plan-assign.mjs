// Spread tasks across several LLM accounts (first assignment: ① order ② filter ③ score ④ pick and reserve)
// Idea from KC-QUEST in lab 03_KC_QUEST of the CWN2026 course · rewritten, no code copied · time in hours, size in k tokens
// account: { name, tool, speed_k_per_hour, max_parallel, cap_k, remaining_k, reset_in_hours, window_hours }
export const DEFAULT_WEIGHTS = { U: 0.4, F: 0.2, R: 0.15, V: 0.15, L: -0.1 }; // weights from the lab · own setting, not measured on our work
export const DEFAULT_SAFETY = 1.2; // margin for the real size exceeding the estimate: before taking a task the remaining quota must be ≥ size × this value (σ of the lab · own setting)
const DEFAULT_WINDOW = 5; // 5-hour limit of the Claude plan (from source, see the planner section of SKILL.md)

const near = (x) => Math.round(x * 1000) / 1000;

export function validateAccounts(accounts, tasks, safety = DEFAULT_SAFETY) {
  if (!Array.isArray(accounts) || !accounts.length) return ["accounts must be a list with at least 1 account"];
  const errors = [], names = new Set();
  for (const [i, a] of accounts.entries()) {
    const who = a?.name ?? `account ${i + 1}`;
    if (!a?.name) errors.push(`${who}: name is required`);
    else if (names.has(a.name)) errors.push(`duplicate account name: ${a.name}`);
    names.add(a?.name);
    for (const key of ["speed_k_per_hour", "cap_k"]) if (!(a?.[key] > 0)) errors.push(`${who}: ${key} must be greater than 0`);
    if (a?.max_parallel !== undefined && !(Number.isInteger(a.max_parallel) && a.max_parallel >= 1)) errors.push(`${who}: max_parallel must be an integer of at least 1`);
  }
  if (errors.length) return errors;
  for (const t of tasks) {
    const fits = accounts.filter((a) => (!t.tool || t.tool === a.tool) && a.cap_k >= t.size * safety);
    if (!fits.length) errors.push(`${t.id}: size ${t.size}k × ${safety} is bigger than the full-bucket quota of every usable account, split the task into smaller ones`);
  }
  return errors;
}

// ③ score of an account for this task · U use quota that is close to resetting first · F fill the bucket that fits · R the emptier bucket · V a fast account takes critical-path tasks · L penalise an overloaded account
export function score(acc, task, { critical, maxSpeed, weights = DEFAULT_WEIGHTS }) {
  const parts = {
    U: 24 / (24 + Math.max(0, acc.resetIn)),
    F: Math.min(1, task.size / acc.left),
    R: acc.left / acc.cap_k,
    V: critical ? acc.speed_k_per_hour / maxSpeed : 0,
    L: acc.running.length / acc.max_parallel,
  };
  return { total: Object.entries(weights).reduce((s, [k, w]) => s + w * (parts[k] ?? 0), 0), parts };
}

// simulate assignment over time: each time a task is ready ① sort by rank ② filter out accounts that break the hard rules ③ score ④ pick the highest score and reserve the quota at once
export function assign(a, accountsIn, { weights = DEFAULT_WEIGHTS, safety = DEFAULT_SAFETY } = {}) {
  const accounts = accountsIn.map((x) => ({ ...x, max_parallel: x.max_parallel ?? 1, window: x.window_hours ?? DEFAULT_WINDOW,
    left: x.remaining_k ?? x.cap_k, resetIn: x.reset_in_hours ?? x.window_hours ?? DEFAULT_WINDOW, running: [],
    weekLeft: x.week_left_k ?? x.week_cap_k ?? Infinity, weekResetIn: x.week_reset_in_hours ?? Infinity }));
  const maxSpeed = Math.max(...accounts.map((x) => x.speed_k_per_hour));
  const done = new Set(), started = new Set(), out = [];
  let now = 0;
  const ready = () => a.tasks.filter((t) => !started.has(t.id) && t.needs.every((n) => done.has(n)))
    .sort((x, y) => a.rank.get(y.id) - a.rank.get(x.id) || x.id.localeCompare(y.id));
  const anySolo = () => accounts.some((x) => x.running.some((r) => r.solo));
  const busy = () => accounts.some((x) => x.running.length);
  for (let guard = 0; done.size < a.tasks.length; guard++) {
    if (guard > 100000) throw new Error("simulation does not finish: check the quota and task sizes in accounts");
    for (const t of ready()) {
      if (anySolo() || (t.solo && busy())) break;
      const ok = accounts.filter((x) => x.running.length < x.max_parallel && x.left >= t.size * safety && (!t.tool || t.tool === x.tool));
      if (!ok.length) continue;
      const critical = a.cpm.get(t.id).float === 0;
      const ranked = ok.map((x) => ({ x, s: score(x, t, { critical, maxSpeed, weights }) })).sort((p, q) => q.s.total - p.s.total || p.x.name.localeCompare(q.x.name));
      const { x, s } = ranked[0];
      x.left -= t.size; x.weekLeft -= t.size;
      const run = { id: t.id, account: x.name, solo: Boolean(t.solo), start: now, end: now + t.size / x.speed_k_per_hour, score: near(s.total), parts: s.parts, critical };
      x.running.push(run); out.push(run); started.add(t.id);
      if (t.solo) break;
    }
    const finishes = accounts.flatMap((x) => x.running.map((r) => r.end));
    const resets = accounts.flatMap((x) => [now + x.resetIn, ...(x.weekLeft < x.cap_k && Number.isFinite(x.weekResetIn) ? [now + x.weekResetIn] : [])]);
    const next = Math.min(...finishes, ...(finishes.length && ready().length === 0 ? [] : resets));
    if (!(next > now - 1e-9)) throw new Error("simulation went back in time: check window_hours and reset_in_hours in accounts");
    const step = next - now;
    now = next;
    for (const x of accounts) {
      x.resetIn -= step; x.weekResetIn -= step;
      // weekly reset reached → the weekly bucket is full and the 5-hour bucket is usable again (not above its own bucket) · assumes the 5-hour window is not held over (not checked against a source)
      if (x.weekResetIn <= 1e-9) { x.weekLeft = x.week_cap_k ?? Infinity; x.weekResetIn = Infinity; x.left = Math.max(x.left, Math.min(x.cap_k, x.weekLeft)); }
      // one time step may skip several quota windows, so add windows until the next reset time is ahead, otherwise the next window gets next < now
      // a 5-hour reset refills the bucket by no more than the weekly quota left (unknown weekly bucket size = unlimited)
      if (x.resetIn <= 1e-9) { x.left = Math.min(x.cap_k, Math.max(0, x.weekLeft)); while (x.resetIn <= 1e-9) x.resetIn += x.window; }
      for (const r of x.running.filter((q) => q.end <= now + 1e-9)) { done.add(r.id); x.running.splice(x.running.indexOf(r), 1); }
    }
  }
  return { makespan: now, schedule: out, accounts: accounts.map((x) => ({ name: x.name, tool: x.tool, used: near(out.filter((r) => r.account === x.name).reduce((s, r) => s + a.tasks.find((t) => t.id === r.id).size, 0)), tasks: out.filter((r) => r.account === x.name).length })) };
}

// round to 1 decimal first, because 400 × 0.2 gives 80.00000000000001, which would then display as 80.0
const n1 = (x) => { const r = Math.round(x * 10) / 10; return Number.isInteger(r) ? String(r) : r.toFixed(1); };

export function renderAssign(a, res) {
  const title = (id) => { const t = a.tasks.find((x) => x.id === id); return `${t.id}${t.title ? ` ${t.title}` : ""}`.replace(/\|/g, "\\|"); };
  return [
    "## แจกงานข้ามบัญชี", "",
    `ใช้เวลาตามแผน ${n1(res.makespan)} ชั่วโมง · ${res.accounts.map((x) => `${x.name} ${x.tasks} ชิ้น ${n1(x.used)}k`).join(" · ")}`, "",
    "| ชิ้น | บัญชี | เริ่ม → จบ (ชม.) | คะแนน | U · F · R · V · L | วิกฤต |", "|---|---|---|---|---|---|",
    ...[...res.schedule].sort((x, y) => x.start - y.start).map((r) => `| ${title(r.id)} | ${r.account} | ${n1(near(r.start))} → ${n1(near(r.end))} | ${r.score} | ${["U", "F", "R", "V", "L"].map((k) => r.parts[k].toFixed(2)).join(" · ")} | ${r.critical ? "✓" : ""} |`),
    "",
  ].join("\n");
}
