import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildInput } from "./lite-calc.mjs";
import { copiesOf, problems, sourceHash } from "./sync-lite.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

test("buildInput: numbers with commas and true/false are converted, other words stay text", () => {
  assert.deepEqual(buildInput(["a=200,000", "b=-1,234.5", "c=19", "d=true", "e=false", "f=abc", "g=1,00", "h= 7 "], {}),
    { a: 200000, b: -1234.5, c: 19, d: true, e: false, f: "abc", g: "1,00", h: 7 });
});

test("buildInput: a text field keeps a 13-digit tax ID and true as text", () => {
  assert.deepEqual(buildInput(["sellerTaxId=0105551234567", "items.0.name=true"], { text: ["sellerTaxId", "name"] }),
    { sellerTaxId: "0105551234567", items: [{ name: "true" }] });
});

test("buildInput: nested keys, lists from 0 and from 1, defaults for each row", () => {
  assert.deepEqual(buildInput(["buy.rmf=50000", "items.0.fees_pct.total=14"], {}), { buy: { rmf: 50000 }, items: [{ fees_pct: { total: 14 } }] });
  const config = { each: { items: { qty: 1, name: "รายการ" } } };
  const want = { items: [{ qty: 1, name: "a" }, { qty: 3, name: "รายการ" }] };
  assert.deepEqual(buildInput(["items.0.name=a", "items.1.qty=3"], config), want);
  assert.deepEqual(buildInput(["items.1.name=a", "items.2.qty=3"], config), want);
  assert.deepEqual(buildInput([], config), { items: [] });
});

test("buildInput: config input is filled in, can be overridden and is not changed", () => {
  const config = { input: { type: "share", stay: { rate: 1 } } };
  assert.deepEqual(buildInput(["type=tfex", "stay.rate=6.5"], config), { type: "tfex", stay: { rate: 6.5 } });
  assert.deepEqual(config.input, { type: "share", stay: { rate: 1 } });
});

test("buildInput: a word without =, unsafe names and a key that already holds a value are refused", () => {
  assert.throws(() => buildInput(["capital"], {}), /is not key=value/);
  assert.throws(() => buildInput(["=5"], {}), /is not key=value/);
  for (const word of ["__proto__.x=1", "a.constructor=1", "prototype=1"]) assert.throws(() => buildInput([word], {}), /is not a field name/);
  assert.equal({}.x, undefined);
  assert.throws(() => buildInput(["a=1", "a.b=2"], {}), /already holds one value/);
});

test("buildInput: a name that is not in fields, a repeated key and a named list row are refused", () => {
  const config = { fields: ["salary", "buy.rmf", "holdings.*", "items.#.price"] };
  assert.deepEqual(buildInput(["salary=1", "buy.rmf=2", "holdings.หุ้น ไทย=3", "items.0.price=4"], config), { salary: 1, buy: { rmf: 2 }, holdings: { "หุ้น ไทย": 3 }, items: [{ price: 4 }] });
  assert.throws(() => buildInput(["rmf=2"], config), /"rmf" is not a field here.*buy\.rmf/);
  assert.throws(() => buildInput(["items.card.price=4"], config), /use a number/);
  assert.throws(() => buildInput(["items.0.price=4", "items.0.price=5"], config), /given twice/);
  assert.deepEqual(buildInput(["salary=1", "salary=1"], config), { salary: 1 });
});

test("buildInput: derive works out the sum for the model and refuses both forms", () => {
  const config = { derive: { monthly: { to: "salary", times: 12 }, feePct: { to: "cost", times: 0.01, per: ["entry", "stop"] }, "items.#.before.*": { to: "items.#.fees.*", times: 1.07 } } };
  assert.deepEqual(buildInput(["monthly=200,000"], config), { salary: 2400000 });
  assert.deepEqual(buildInput(["feePct=0.2", "entry=12", "stop=10"], config), { entry: 12, stop: 10, cost: 0.044 });
  assert.deepEqual(buildInput(["items.0.before.a=8", "items.0.fees.b=3"], config).items[0].fees, { a: 8.56, b: 3 });
  assert.throws(() => buildInput(["monthly=5", "salary=60"], config), /not both/);
  assert.throws(() => buildInput(["monthly=abc"], config), /must be a number/);
  const two = { derive: { fee: { to: "cost" }, feeWithVat: { to: "cost", times: 2 } } };
  assert.throws(() => buildInput(["fee=1", "feeWithVat=1"], two), /Use feeWithVat or fee, not both/);
});

test("buildInput: a hint on max, and total next to a named fee stops", () => {
  assert.throws(() => buildInput(["monthly=720000"], { max: { monthly: [400000, "Yearly pay: use salary"] } }), /over 400000\. Yearly pay/);
  const config = { alone: ["items.#.fees"] };
  assert.throws(() => buildInput(["items.0.fees.total=11", "items.0.fees.a=8"], config), /not both/);
  assert.deepEqual(buildInput(["items.0.fees.total=11"], config).items[0].fees, { total: 11 });
});

test("buildInput: a text value with spaces and no quotes is joined, a number is not", () => {
  assert.deepEqual(buildInput(["name=credit", "card", "1", "rate=16"], { text: ["name"] }), { name: "credit card 1", rate: 16 });
  assert.throws(() => buildInput(["rate=16", "card"], { text: ["name"] }), /is not key=value/);
});

test("buildInput: a field typed with a space, a repeated row, place 01, max and oneOf are refused", () => {
  const config = { text: ["name"], fields: ["whtRate", "type", "items.#.name", "items.#.price"], max: { whtRate: 5 }, oneOf: { type: ["share", "etf"] } };
  assert.throws(() => buildInput(["items.0.name=a", "whtRate", "3"], config), /"whtRate" needs =/);
  assert.throws(() => buildInput(["items.0.price=1", "items.0.price=1"], config), /given twice/);
  assert.throws(() => buildInput(["items.0.price=1", "items.01.price=1"], config), /use a number/);
  assert.throws(() => buildInput(["whtRate=6"], config), /is over 5/);
  assert.throws(() => buildInput(["type=forex"], config), /share or etf/);
  assert.deepEqual(buildInput(["type=etf", "whtRate=5"], config), { type: "etf", whtRate: 5 });
});

test("buildInput: below refuses a stop at or over the entry", () => {
  const config = { below: { stop: "entry" } };
  assert.deepEqual(buildInput(["entry=20", "stop=19"], config), { entry: 20, stop: 19 });
  for (const stop of [20, 21]) assert.throws(() => buildInput(["entry=20", `stop=${stop}`], config), /stop .* must be lower than entry 20/);
});

test("buildInput: min and max reach list rows, and 0 passes min", () => {
  const config = { fields: ["funds.#.terPct"], min: { "funds.#.terPct": [0.05, "Write 1.8% as 1.8"] }, max: { "funds.#.terPct": 10 } };
  assert.throws(() => buildInput(["funds.1.terPct=0.018"], config), /under 0.05. Write 1.8% as 1.8/);
  assert.throws(() => buildInput(["funds.0.terPct=11"], config), /is over 10/);
  assert.deepEqual(buildInput(["funds.0.terPct=0", "funds.1.terPct=1.8"], config), { funds: [{ terPct: 0 }, { terPct: 1.8 }] });
});

test("buildInput: an empty value counts as not given", () => {
  assert.deepEqual(buildInput(["a=1", "sector="], { fields: ["a", "sector"], input: { sector: "general" }, oneOf: { sector: ["general", "bank"] } }), { a: 1, sector: "general" });
});

test("buildInput: none on a group leaves the group out, on a real field it stays a value", () => {
  const fields = ["salary", "sso.months", "sso.avgWage"];
  for (const none of ["false", "no", "None", "0", "ไม่มี"]) assert.deepEqual(buildInput(["salary=1", `sso=${none}`], { fields }), { salary: 1 });
  assert.deepEqual(buildInput(["salary=0"], { fields }), { salary: 0 });
  assert.throws(() => buildInput(["salary=1", "sso=true"], { fields }), /sso/);
  assert.throws(() => buildInput(["salary=1", "sss=false"], { fields }), /sss/);
});

test("buildInput: a list in one word becomes rows, with or without spaces, and a bad item is refused", () => {
  const config = { fields: ["results", "trades.#.r"], text: ["results"], lists: { results: ["trades", "r"] } };
  const rows = { trades: [{ r: 2.5 }, { r: -1 }, { r: -1 }] };
  assert.deepEqual(buildInput(["results=+2.5,-1,-1"], config), rows);
  assert.deepEqual(buildInput(["results=+2.5R,", "-1x2"], config), rows);
  for (const item of ["win", "1.5x0", "1x"]) assert.throws(() => buildInput([`results=2,${item}`], config), /is not a number/);
  assert.throws(() => buildInput(["results=1", "trades.0.r=1"], config), /not both/);
});

test("buildInput: list items follow max, minus too, and a thousands comma is refused", () => {
  const config = { fields: ["results", "trades.#.r"], text: ["results"], lists: { results: ["trades", "r"] }, max: { "trades.#.r": 100 } };
  for (const words of [["results=2000,-1"], ["results=1,-1000"], ["trades.0.r=-1000"]]) assert.throws(() => buildInput(words, config), /is over 100/);
  assert.throws(() => buildInput(["results=+2,000,-1"], config), /"000" is not a number/);
});

test("buildInput: numbers, anyOf, known and ratios stop a value that would be ignored or in the wrong unit", () => {
  const must = { fields: ["must.#.max", "must.#.criterion"], numbers: ["must.#.max"], anyOf: { must: ["min", "max"] } };
  assert.throws(() => buildInput(["must.0.max=20000บาท"], must), /must be a number/);
  assert.throws(() => buildInput(["must.0.criterion=price"], must), /needs min or max/);
  const same = { text: ["name", "criterion"], known: { "must.#.criterion": ["options.#.values.*"], "options.#.values.*": ["criteria.#.name", "must.#.criterion"] } };
  const right = ["criteria.0.name=price", "options.0.values.price=5"];
  assert.doesNotThrow(() => buildInput(right, same));
  for (const word of ["must.0.criterion=budget", "must.0.max=5", "options.0.values.battery=8"]) assert.throws(() => buildInput([...right, word], same), /Use the same name in both/);
  const unit = { ratios: [{ of: ["price", "shares"], by: ["equity", "unit"], low: 0.02, high: 200, hint: "Check unit" }] };
  const company = (equity, by) => buildInput(["price=40", "shares=1000000000", `equity=${equity}`, `unit=${by}`], unit);
  for (const [equity, by] of [[20000, 1], [20000, 1000], [2e10, 1e6]]) assert.throws(() => company(equity, by), /Check unit/);
  assert.doesNotThrow(() => company(-20000, 1e6));
});

test("the real repo has 0 errors", () => {
  const map = JSON.parse(readFileSync(join(ROOT, "scripts/sync/lite.json"), "utf8"));
  assert.deepEqual(problems(ROOT, map).errors, []);
});

function put(root, path, text) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}
// repo จำลอง: ปลั๊กอิน p-lite มี 1 skill ที่คัดลอกสคริปต์และ calc.mjs ตรงกับต้นทาง
function inRepo(run) {
  const root = mkdtempSync(join(tmpdir(), "sync-lite-"));
  try {
    const skill = { source: ["p/skills/s"], scripts: { from: "p/skills/s/scripts", files: ["x.mjs"], calc: true } };
    put(root, "plugins/p/skills/s/SKILL.md", "source\n");
    put(root, "plugins/p/skills/s/scripts/x.mjs", "x\n");
    put(root, "scripts/sync/lite-calc.mjs", "calc\n");
    put(root, "plugins-lite/p-lite/skills/s/SKILL.md", "card\n");
    for (const { from, to } of copiesOf("p-lite", "s", skill)) put(root, to, readFileSync(join(root, from), "utf8"));
    skill.reviewed = sourceHash(root, skill.source);
    return run(root, { "p-lite": { s: skill } });
  } finally { rmSync(root, { recursive: true, force: true }); }
}

test("fake repo: clean, also when a copy has CRLF line ends", () => inRepo((root, map) => {
  assert.deepEqual(problems(root, map), { errors: [], warnings: [] });
  put(root, "plugins-lite/p-lite/skills/s/scripts/x.mjs", "x\r\n");
  assert.deepEqual(problems(root, map), { errors: [], warnings: [] });
}));

test("fake repo: a lite plugin that is not in the map is an error", () => inRepo((root, map) => {
  put(root, "plugins-lite/new-lite/skills/s/SKILL.md", "card\n");
  assert.deepEqual(problems(root, map).errors.map((line) => line.split(":")[0]), ["new-lite"]);
}));

test("fake repo: a changed or missing copy is an error", () => inRepo((root, map) => {
  put(root, "plugins-lite/p-lite/skills/s/scripts/x.mjs", "edited\n");
  rmSync(join(root, "plugins-lite/p-lite/skills/s/scripts/calc.mjs"));
  const { errors, warnings } = problems(root, map);
  assert.equal(errors.length, 2);
  assert.ok(errors[0].includes("scripts/x.mjs") && errors[1].includes("scripts/calc.mjs"), errors.join("\n"));
  assert.deepEqual(warnings, []);
}));

test("fake repo: a changed source card is a warning only", () => inRepo((root, map) => {
  put(root, "plugins/p/skills/s/SKILL.md", "new source\n");
  const { errors, warnings } = problems(root, map);
  assert.deepEqual(errors, []);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /p-lite\/s/);
}));

test("fake repo: a card over 2200 characters is an error", () => inRepo((root, map) => {
  put(root, "plugins-lite/p-lite/skills/s/SKILL.md", "a".repeat(2200));
  assert.deepEqual(problems(root, map).errors, []);
  put(root, "plugins-lite/p-lite/skills/s/SKILL.md", "a".repeat(2201));
  const { errors } = problems(root, map);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /2201/);
}));

test("fake repo: 11 skills is an error, 10 is not", () => inRepo((root, map) => {
  const add = (name) => {
    put(root, `plugins-lite/p-lite/skills/${name}/SKILL.md`, "card\n");
    map["p-lite"][name] = { source: ["p/skills/s"], reviewed: map["p-lite"].s.reviewed };
  };
  for (let i = 2; i <= 10; i++) add(`s${i}`);
  assert.deepEqual(problems(root, map).errors, []);
  add("s11");
  const { errors } = problems(root, map);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /11 skill/);
}));

test("fake repo: a folder missing from the map and a mapped skill without a folder are errors", () => inRepo((root, map) => {
  put(root, "plugins-lite/p-lite/skills/extra/SKILL.md", "card\n");
  map["p-lite"].gone = { source: ["p/skills/s"] };
  const { errors } = problems(root, map);
  assert.equal(errors.length, 2);
  assert.ok(errors[0].startsWith("p-lite/extra:") && errors[1].startsWith("p-lite/gone:"), errors.join("\n"));
}));

const calculators = readdirSync(join(ROOT, "plugins-lite")).flatMap((plugin) =>
  readdirSync(join(ROOT, "plugins-lite", plugin, "skills")).map((skill) => join(ROOT, "plugins-lite", plugin, "skills", skill)))
  .filter((folder) => existsSync(join(folder, "scripts", "calc.json")));
const calc = (folder, words) => spawnSync(process.execPath, [join(folder, "scripts", "calc.mjs"), ...words], { encoding: "utf8" });
const exampleOf = (folder) => JSON.parse(readFileSync(join(folder, "scripts", "calc.json"), "utf8")).example;

test("there are calculators to check", () => assert.ok(calculators.length > 0));

for (const folder of calculators) test(`example runs and is on the card: ${folder.slice(ROOT.length).replaceAll("\\", "/")}`, () => {
  const example = exampleOf(folder);
  const run = calc(folder, example.split(" "));
  assert.equal(run.status, 0, run.stderr);
  const card = readFileSync(join(folder, "SKILL.md"), "utf8");
  assert.ok(card.includes(`calc.mjs ${example}`), "SKILL.md lacks the example command");
  // Every number of 3 or more digits in the example answer must come from the calculator (or the question)
  const answer = card.match(/^Example answer: (.*)$/m)?.[1] ?? "", plain = (run.stdout + example).replaceAll(",", "");
  for (const number of answer.replaceAll(",", "").match(/\d{3,}(\.\d+)?/g) ?? []) if (!/^2[05]\d\d$/.test(number)) assert.ok(plain.includes(number), `example answer says ${number}, the calculator does not`);
});

test("wrong names that a small model types stop with the right name", () => {
  const at = (path) => join(ROOT, "plugins-lite", path);
  const tax = at("trading-finance-lite/skills/income-tax");
  for (const [folder, words, says] of [
    [tax, ["salary=720000", "rmf=50000"], /buy\.rmf/],
    [at("e-commerce-lite/skills/document-total"), ["items.0.price=1000", "wht=3"], /whtRate/],
    [at("trading-finance-lite/skills/refinance"), ["balance=2400000", "payment=18000", "stay.rate=6.5", "options.0.rate=3.2"], /cost/],
  ]) {
    const run = calc(folder, words);
    assert.equal(run.status, 1);
    assert.match(run.stderr, says);
  }
  assert.equal(calc(at("trading-finance-lite/skills/refinance"), ["balance=2400000", "payment=18000", "stay.rate=6.5", "options.0.cost=28200", "options.0.rates.0.months=12", "options.0.rates.0.rate=2.5", "options.0.rates.1.rate=4.5"]).status, 0);
  assert.match(calc(tax, ["salary=720000", "year=2570"]).stdout, /2570/);
  // A fund bought now falls under the 2570 cap; only an explicit 2569 uses the old one
  assert.match(calc(tax, ["salary=2000000", "buy.thaiesg=300000"]).stdout, /ประหยัด 25,000/);
  assert.match(calc(tax, ["salary=2000000", "buy.thaiesg=300000", "year=2569"]).stdout, /ประหยัด 75,000/);
  assert.match(calc(tax, ["salary=720000", "deductions.child=2"]).stderr, /not how many people/);
  assert.equal(calc(at("personal-life-lite/skills/electricity-check"), ["months.1.units=300", "months.2.units=310", "months.3.units=290", "months.4.units=420"]).status, 0);
});

test("a value in the wrong unit stops instead of printing a wrong number", () => {
  const at = (path) => join(ROOT, "plugins-lite", path);
  const total = at("e-commerce-lite/skills/document-total"), debt = ["budget=8000", "debts.0.balance=50000"];
  const move = ["balance=2400000", "payment=18000", "options.0.cost=28200"];
  for (const [folder, words, says] of [
    [total, ["items.0.price=1000", "whtRate=0.03"], /Write 3% as 3/],
    [total, ["items.0.price=1000", "vatRate=0.07"], /Write 7% as 7/],
    [total, ["items.0.price=1000", "whtRate=7"], /whtRate must be/],
    [at("e-commerce-lite/skills/net-salary"), ["employees.0.gross=50000", "employees.0.pvd_employee_pct=0.05"], /as 5/],
    [at("e-commerce-lite/skills/selling-price"), ["items.0.cost=100", "items.0.margin_pct=0.2", "items.0.fees_pct.total=14"], /margin_pct.*as 5/],
    [at("e-commerce-lite/skills/selling-price"), ["items.0.cost=100", "items.0.margin_pct=20", "items.0.fees_pct.total=0.14"], /fees_pct.*as 5/],
    [at("e-commerce-lite/skills/selling-price"), ["items.0.cost=100", "items.0.margin_pct=20", "items.0.fees_pct.total=14", "items.0.campaign.extra_pct=0.05"], /extra_pct.*as 5/],
    [at("trading-finance-lite/skills/debt-payoff"), [...debt, "debts.0.rate=24", "debts.0.minPct=0.05"], /minPct.*as 5/],
    [at("trading-finance-lite/skills/debt-payoff"), [...debt, "debts.0.rate=0.24", "debts.0.minPct=5"], /rate.*as 5/],
    [at("trading-finance-lite/skills/refinance"), [...move, "stay.rate=6.5", "options.0.rate=0.032"], /options\.0\.rate.*as 5/],
    [at("trading-finance-lite/skills/refinance"), [...move, "stay.rate=0.065", "options.0.rate=3.2"], /stay\.rate.*as 5/],
    [at("trading-finance-lite/skills/income-tax"), ["salary=60000"], /month × 12/],
  ]) {
    const run = calc(folder, words);
    assert.equal(run.status, 1, words.join(" "));
    assert.match(run.stderr, says);
    assert.equal(run.stdout, "");
  }
  assert.equal(calc(total, ["items.0.price=1000", "whtRate=0"]).status, 0);
  for (const zero of ["otherIncome=0", "dividends.amount=0"]) assert.equal(calc(at("trading-finance-lite/skills/income-tax"), ["salary=50000", zero]).status, 1, zero);
  assert.equal(calc(at("e-commerce-lite/skills/selling-price"), ["items.0.cost=100", "items.0.margin_pct=20", "items.0.fees_pct.total=0.3"]).status, 1);
  assert.match(calc(at("trading-finance-lite/skills/income-tax"), ["salary=60000", "otherIncome=500000"]).stdout, /24,500/);
});

test("a bad value exits 1 and prints the example line", () => {
  const folder = join(ROOT, "plugins-lite/trading-finance-lite/skills/position-size");
  const run = calc(folder, ["capital=abc", "entry=20", "stop=19"]);
  assert.equal(run.status, 1);
  assert.ok(run.stderr.includes(`Example: node calc.mjs ${exampleOf(folder)}`), run.stderr);
});
