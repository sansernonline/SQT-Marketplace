// --self-test: numbers that can be worked by hand, so a broken formula fails its own case · runs as `node decide.test.mjs` and as `node decide.mjs --self-test`
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { score } from "./lib/score.mjs";
import { payoff } from "./lib/payoff.mjs";
import { knapsack } from "./lib/knapsack.mjs";
import { priority } from "./lib/priority.mjs";
import { pairwise } from "./lib/pairwise.mjs";
import { review } from "./lib/review.mjs";

const TEMPLATES = join(dirname(fileURLToPath(import.meta.url)), "..", "templates");
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg}: ${a} ≠ ${b}`);

const CASES = {
  "score: hard rules cut before normalize, and the order is right"() {
    const r = score({
      criteria: [{ name: "fee", weight: 1, better: "low" }, { name: "ret", weight: 1, better: "high" }],
      must: [{ criterion: "risk", max: 5 }],
      options: [
        { name: "A", values: { fee: 1, ret: 10, risk: 4 } },
        { name: "B", values: { fee: 2, ret: 6, risk: 4 } },
        { name: "C", values: { fee: 0, ret: 99, risk: 8 } },
      ],
    });
    assert.deepEqual(r.excluded.map((e) => e.name), ["C"], "C is over the risk limit, must be cut");
    assert.deepEqual(r.ranked.map((o) => o.name), ["A", "B"]);
    near(r.ranked[0].score, 1, "A is best on both criteria");
    assert.ok(r.stable, "A wins every criterion, so shifting weights must not flip it");
  },
  "score: a missing criterion value = cut, not filled with zero"() {
    const r = score({ criteria: [{ name: "x", weight: 1 }], options: [{ name: "A", values: { x: 1 } }, { name: "B", values: {} }] });
    assert.deepEqual(r.excluded.map((e) => e.name), ["B"]);
  },
  "score: close, and shifting weights flips it = not stable"() {
    const r = score({
      criteria: [{ name: "a", weight: 0.52 }, { name: "b", weight: 0.48 }],
      options: [{ name: "X", values: { a: 1, b: 0 } }, { name: "Y", values: { a: 0, b: 1 } }],
    });
    assert.equal(r.ranked[0].name, "X");
    assert.equal(r.stable, false);
    assert.ok(r.flips.some((f) => f.top === "Y"));
  },
  "payoff: expected value and minimum regret are computed right"() {
    const r = payoff({
      options: ["fixed", "float"], better: "low",
      scenarios: [{ name: "up", p: 0.5 }, { name: "down", p: 0.5 }],
      table: { fixed: [100, 100], float: [150, 40] },
    });
    near(r.rows[1].ev, 95, "float EV");
    assert.equal(r.evBest, "float");
    assert.equal(r.rows[0].maxRegret, 60);
    assert.equal(r.rows[1].maxRegret, 50);
    assert.equal(r.regretBest, "float");
  },
  "payoff: probabilities not summing to 1 = no expected value"() {
    const r = payoff({ options: ["a", "b"], scenarios: [{ name: "s1", p: 0.3 }, { name: "s2", p: 0.3 }], table: { a: [1, 2], b: [2, 1] } });
    assert.equal(r.hasP, false);
    assert.equal(r.evBest, null);
  },
  "knapsack: trying every set beats greedy in the classic case"() {
    // ratio greedy takes a (6/5) first and then b and c do not fit · the true best is b + c = 10
    const r = knapsack({ budget: 8, items: [{ name: "a", cost: 5, value: 6.5 }, { name: "b", cost: 4, value: 5 }, { name: "c", cost: 4, value: 5 }] });
    assert.equal(r.value, 10);
    assert.deepEqual(r.ranked.filter((x) => x.chosen).map((x) => x.name).sort(), ["b", "c"]);
  },
  "knapsack: a must item has to be in the set"() {
    const r = knapsack({ budget: 10, items: [{ name: "must", cost: 6, value: 1, must: true }, { name: "x", cost: 5, value: 100 }, { name: "y", cost: 4, value: 3 }] });
    assert.deepEqual(r.ranked.filter((x) => x.chosen).map((x) => x.name).sort(), ["must", "y"]);
  },
  "knapsack: max_items limits the item count"() {
    const r = knapsack({ budget: 100, max_items: 2, items: [{ name: "a", cost: 1, value: 3 }, { name: "b", cost: 1, value: 2 }, { name: "c", cost: 1, value: 1 }] });
    assert.deepEqual(r.ranked.filter((x) => x.chosen).map((x) => x.name), ["a", "b"]);
  },
  "input check: a bad value must stop and name the field, not carry on as NaN"() {
    const opts = [{ name: "A", values: { x: 1 } }, { name: "B", values: { x: 2 } }];
    assert.throws(() => score({ criteria: [{ name: "x" }], options: opts }), /weight/);
    assert.throws(() => score({ criteria: [{ name: "x", weight: "1" }], options: opts }), /weight/);
    assert.throws(() => score({ criteria: [{ name: "x", weight: 1, better: "Low" }], options: opts }), /better/);
    assert.throws(() => payoff({ options: ["a"], scenarios: [{ name: "s" }], table: { a: ["1"] } }), /table\.a\[0\]/);
    assert.throws(() => review({ cap: 3, rounds: [{ high: "x" }] }), /rounds\[0\]\.high/);
    assert.throws(() => priority({ method: "rice", items: [{ name: "a", reach: 1, impact: 1, confidence: 80, effort: 1 }] }), /confidence/);
    assert.throws(() => knapsack({ budget: 5, items: [{ name: "a", cost: 1 }] }), /value/);
  },
  "payoff: higher is better uses worst and regret the higher-is-better way"() {
    const r = payoff({ options: ["safe", "risky"], scenarios: [{ name: "good", p: 0.5 }, { name: "bad", p: 0.5 }], table: { safe: [50, 40], risky: [100, 0] } });
    assert.equal(r.evBest, "risky", "EV 50 > 45");
    assert.equal(r.worstBest, "safe", "worst 40 > 0");
    assert.deepEqual(r.rows.map((x) => x.maxRegret), [50, 40]);
    assert.equal(r.regretBest, "risky");
  },
  "priority: wsjf = (value + time + risk) ÷ size"() {
    const r = priority({ method: "wsjf", items: [{ name: "a", value: 8, time: 1, risk: 1, size: 5 }, { name: "b", value: 1, time: 5, risk: 3, size: 3 }] });
    near(r.rows.find((x) => x.name === "a").score, 2, "a");
    near(r.rows.find((x) => x.name === "b").score, 3, "b");
    assert.equal(r.rows[0].name, "b");
  },
  "pairwise: winning 2 to 1 many times gives strength near 2x · losing everything is still not zero"() {
    const j = [];
    for (let i = 0; i < 100; i++) j.push({ first: "A", second: "B", winner: "A" }, { first: "B", second: "A", winner: "A" }, { first: "A", second: "B", winner: "B" });
    const r = pairwise({ items: ["A", "B"], judgments: j });
    const ratio = r.ranked[0].strength / r.ranked[1].strength;
    assert.ok(Math.abs(ratio - 2) < 0.05, `ratio ${ratio}`);
    const z = pairwise({ items: ["X", "Y"], judgments: [{ first: "X", second: "Y", winner: "X" }, { first: "Y", second: "X", winner: "X" }] });
    assert.ok(z.ranked[1].strength > 0, "the phantom middle item prevents zero");
  },
  "review: the decay rate comes from the last 2 rounds"() {
    const r = review({ cap: 5, rounds: [{ high: 0, medium: 8 }, { high: 0, medium: 2 }] });
    near(r.decay, 0.25, "2 ÷ 8"); near(r.expectNext, 0.5, "2 × 0.25");
    assert.equal(r.action, "fix-and-close", "0.5 is below the price 2");
    const partial = review({ cap: 5, value: { high: 5 }, rounds: [{ high: 1, medium: 1 }] });
    assert.equal(partial.values[0], 6, "give only some value fields, the rest use defaults");
  },
  "knapsack: runner-up set · group cap · greedy compared with the single best item"() {
    const r = knapsack({ budget: 8, items: [{ name: "a", cost: 5, value: 6.5 }, { name: "b", cost: 4, value: 5 }, { name: "c", cost: 4, value: 5 }] });
    assert.equal(r.runnerUp.value, 6.5, "runner-up is a alone");
    const g = knapsack({ budget: 10, groups: { tax: 5 }, items: [{ name: "x", cost: 4, value: 10, group: "tax" }, { name: "y", cost: 4, value: 9, group: "tax" }, { name: "z", cost: 2, value: 1 }] });
    assert.deepEqual(g.ranked.filter((i) => i.chosen).map((i) => i.name).sort(), ["x", "z"], "group tax fits only one item");
    // over 20 items (greedy): the small item with ratio 2 is taken first, the remaining budget 21 cannot fit the big item (cost 22 · ratio 1.8) · gets only 2 · the big item alone gets 40
    const filler = Array.from({ length: 20 }, (_, i) => ({ name: `f${i}`, cost: 30, value: 1 }));
    const big = knapsack({ budget: 22, items: [...filler, { name: "small", cost: 1, value: 2 }, { name: "big", cost: 22, value: 40 }] });
    assert.equal(big.value, 40, "must compare with the single highest-value item");
    const tie = knapsack({ budget: 10, items: [{ name: "cheap", cost: 2, value: 5 }, { name: "dear", cost: 6, value: 5 }] });
    assert.equal(tie.cost, 8, "the budget is enough, pick both items");
    // set {x} is found first (value 8 cost 4) · set {z, y} has the same value 8 but cost 3.5 and must win
    const tie2 = knapsack({ budget: 4, items: [{ name: "z", cost: 1, value: 3 }, { name: "x", cost: 4, value: 8 }, { name: "y", cost: 2.5, value: 5 }] });
    assert.equal(tie2.cost, 3.5, "equal value: the lower cost wins");
    assert.equal(big.runnerUp, null, "over 20 items there is no runner-up set");
  },
  "edge values from improve 2026-11-08: eisenhower outside 1–5 · payoff ties"() {
    assert.throws(() => priority({ method: "eisenhower", items: [{ name: "a", urgent: 50, important: 1, minutes: 10 }] }), /1–5/);
    assert.throws(() => priority({ method: "eisenhower", items: [{ name: "a", urgent: 3, important: 0, minutes: 10 }] }), /1–5/);
    const tie = payoff({ options: ["x", "y"], scenarios: [{ name: "s1", p: 0.5 }, { name: "s2", p: 0.5 }], table: { x: [1, 2], y: [2, 1] } });
    assert.equal(tie.evBest, "x เสมอ y"); assert.equal(tie.regretBest, "x เสมอ y");
  },
  "formulas that test round 2 did not yet guard"() {
    const ev = payoff({ options: ["a", "b"], scenarios: [{ name: "s1", p: 0.9 }, { name: "s2", p: 0.1 }], table: { a: [10, 0], b: [0, 50] } });
    near(ev.rows[0].ev, 9, "a = 0.9 × 10"); near(ev.rows[1].ev, 5, "b = 0.1 × 50"); assert.equal(ev.evBest, "a");
    const low = payoff({ options: ["x", "y"], better: "low", scenarios: [{ name: "s1" }, { name: "s2" }], table: { x: [1, 9], y: [5, 6] } });
    assert.deepEqual(low.rows.map((r) => r.worst), [9, 6], "cost: the worst is the highest value");
    assert.equal(low.worstBest, "y");
    assert.equal(review({ cap: 5, rounds: [{ high: 0, medium: 3 }] }).action, "fix-and-close", "first round 3 × 0.5 = 1.5 is below 2");
    assert.equal(review({ cap: 5, rounds: [{ high: 0, medium: 3 }, { high: 0, medium: 3 }] }).action, "stuck", "same value = no progress");
    assert.equal(review({ cap: 5, value: { medium: 2 }, rounds: [{ high: 0, medium: 3 }] }).values[0], 6, "reads value.medium");
    assert.throws(() => score({ criteria: [{ name: "x", weight: 0 }], options: [{ name: "A", values: { x: 1 } }] }), /weight/);
    const e = priority({ method: "eisenhower", items: [{ name: "edge", urgent: 3, important: 3, minutes: 10 }, { name: "long", urgent: 5, important: 5, minutes: 100 }, { name: "short", urgent: 4, important: 4, minutes: 10 }] });
    assert.equal(e.rows.find((x) => x.name === "edge").quadrant, "ทำเลย", "urgent and important of 3 count as yes");
    assert.deepEqual(e.rows.map((x) => x.name), ["short", "edge", "long"], "divide by minutes: 16/10 > 9/10 > 25/100");
  },
  "priority: rice and eisenhower sort right"() {
    const rice = priority({ method: "rice", items: [{ name: "a", reach: 100, impact: 1, confidence: 0.5, effort: 1 }, { name: "b", reach: 10, impact: 3, confidence: 1, effort: 0.5 }] });
    assert.deepEqual(rice.rows.map((x) => x.name), ["b", "a"]);
    const e = priority({ method: "eisenhower", items: [{ name: "drop", urgent: 1, important: 1, minutes: 1 }, { name: "now", urgent: 5, important: 5, minutes: 60 }, { name: "plan", urgent: 1, important: 5, minutes: 5 }] });
    assert.deepEqual(e.rows.map((x) => x.quadrant), ["ทำเลย", "นัดเวลาทำ", "ตัดทิ้ง"]);
  },
  "priority: must_first always goes first, even with the lowest score"() {
    const r = priority({ method: "rice", items: [{ name: "big", reach: 1000, impact: 3, confidence: 1, effort: 1 }, { name: "unsafe", reach: 1, impact: 0.25, confidence: 0.1, effort: 10, must_first: true }, { name: "mid", reach: 10, impact: 1, confidence: 1, effort: 1 }] });
    assert.deepEqual(r.rows.map((x) => x.name), ["unsafe", "big", "mid"]);
    const e = priority({ method: "eisenhower", items: [{ name: "now", urgent: 5, important: 5, minutes: 1 }, { name: "drop", urgent: 1, important: 1, minutes: 99, must_first: true }] });
    assert.equal(e.rows[0].name, "drop", "crosses the eisenhower groups too");
    assert.throws(() => priority({ method: "wsjf", items: [{ name: "a", value: 1, time: 1, risk: 1, size: 1, must_first: "yes" }] }), /must_first/);
  },
  "priority: duplicate name warns · impact outside 0.25–3 stops"() {
    const it = (name, impact = 1) => ({ name, reach: 1, impact, confidence: 1, effort: 1 });
    assert.deepEqual(priority({ method: "rice", items: [it("a"), it("a"), it("b")] }).warnings, ["ชื่อซ้ำ: a · ตั้งชื่อให้ต่างกันแล้วรันใหม่"]);
    assert.deepEqual(priority({ method: "rice", items: [it("a"), it("b")] }).warnings, []);
    assert.throws(() => priority({ method: "rice", items: [it("a", 99)] }), /impact must be within 0\.25–3/);
    assert.throws(() => priority({ method: "rice", items: [it("a", 0.1)] }), /impact/);
  },
  "pairwise: winning every pair takes 1st, and a pair that reverses on swap counts as a tie"() {
    const j = (first, second, winner) => ({ first, second, winner });
    const r = pairwise({ items: ["A", "B", "C"], judgments: [j("A", "B", "A"), j("B", "A", "A"), j("A", "C", "A"), j("C", "A", "A"), j("B", "C", "B"), j("C", "B", "C")] });
    assert.deepEqual(r.ranked.map((x) => x.name)[0], "A");
    assert.equal(r.biased, 1, "B and C reverse when swapped");
    near(r.ranked[1].strength, r.ranked[2].strength, "B and C tie, so they must have equal strength");
  },
  "review: all 4 stop rules"() {
    assert.equal(review({ cap: 3, rounds: [{ high: 0, medium: 0 }] }).action, "pass");
    assert.equal(review({ cap: 3, rounds: [{ high: 1, medium: 0 }] }).action, "again", "a high finding left must be reviewed again");
    assert.equal(review({ cap: 3, rounds: [{ high: 2, medium: 4 }, { high: 0, medium: 1 }] }).action, "fix-and-close", "10 → 1, next round expects 0.1, not worth it");
    assert.equal(review({ cap: 3, rounds: [{ high: 0, medium: 6 }] }).action, "again", "6 × 0.5 = 3 is still worth the price 2");
    assert.equal(review({ cap: 5, rounds: [{ high: 1, medium: 1 }, { high: 1, medium: 2 }] }).action, "stuck", "value did not drop");
    assert.equal(review({ cap: 2, rounds: [{ high: 3, medium: 0 }, { high: 1, medium: 0 }] }).action, "stuck", "cap reached");
  },
  "templates: every example file runs"() {
    const commands = { score, payoff, knapsack, priority, pairwise, review };
    for (const f of readdirSync(TEMPLATES).filter((x) => x.endsWith(".json"))) {
      const run = commands[basename(f, ".json")];
      assert.ok(run, `templates/${f} matches no command`);
      run(JSON.parse(readFileSync(join(TEMPLATES, f), "utf8")));
    }
  },
};

export function selfTest() {
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n  ${e.message}`); }
  }
  console.log(`${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) selfTest();
