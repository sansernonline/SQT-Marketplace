import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { adaptCard, hermesHome, install, installedPlugins, profileHome } from "./install-hermes.mjs";

function sample(t) {
  const root = mkdtempSync(join(tmpdir(), "install-hermes-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const skill = (plugin, name, text) => { const at = join(root, "dist", plugin, "skills", name); mkdirSync(at, { recursive: true }); writeFileSync(join(at, "SKILL.md"), text); };
  skill("e-commerce", "superuser", "shop lead"); skill("e-commerce", "sales-copy", "copy");
  skill("superuser", "superuser", "core lead"); skill("superuser", "handoff", "handoff");
  mkdirSync(join(root, "hermes", "skills", "apple"), { recursive: true });
  return { bundles: join(root, "dist"), home: join(root, "hermes"), target: join(root, "hermes", "skills", "sqt-marketplace") };
}

test("ชื่อซ้ำเหลือตัวเดียว และใช้ superuser ตัวกลาง", (t) => {
  const { bundles, home, target } = sample(t);
  assert.equal(install(bundles, home, ["e-commerce", "superuser"]).count, 3);
  assert.equal(readFileSync(join(target, "superuser", "SKILL.md"), "utf8"), "core lead");
});
test("รันซ้ำแล้ว skill ที่เลิกใช้หายไป ของเดิมใน Hermes ยังอยู่", (t) => {
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["e-commerce", "superuser"]);
  install(bundles, home, ["superuser"]);
  assert.equal(existsSync(join(target, "sales-copy")), false);
  assert.equal(existsSync(join(home, "skills", "apple")), true);
});
test("ของที่เพิ่มหรือแก้เองถูกสำรองก่อนลงใหม่", (t) => {
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["superuser"]);
  mkdirSync(join(target, "mine")); writeFileSync(join(target, "mine", "SKILL.md"), "mine");
  writeFileSync(join(target, "handoff", "SKILL.md"), "edited");
  const { kept, backup } = install(bundles, home, ["superuser"]);
  assert.deepEqual(kept.sort(), ["handoff", "mine"]);
  assert.equal(readFileSync(join(backup, "handoff", "SKILL.md"), "utf8"), "edited");
  assert.equal(readFileSync(join(target, "handoff", "SKILL.md"), "utf8"), "handoff");
  assert.deepEqual(install(bundles, home, ["superuser"]).kept, []);
});
test("ลงซ้ำในมิลลิวินาทีเดียวกัน ของสำรองชุดก่อนไม่ถูกทับ", (t) => {
  t.mock.timers.enable({ apis: ["Date"] });
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["superuser"]);
  const editAndInstall = (text) => { writeFileSync(join(target, "handoff", "SKILL.md"), text); return install(bundles, home, ["superuser"]).backup; };
  const first = editAndInstall("first"), second = editAndInstall("second");
  assert.equal(readFileSync(join(first, "handoff", "SKILL.md"), "utf8"), "first");
  assert.equal(readFileSync(join(second, "handoff", "SKILL.md"), "utf8"), "second");
});
for (const failAt of [1, 2]) test(`ย้ายโฟลเดอร์ไม่ได้ครั้งที่ ${failAt} ของเดิมยังครบ และรันซ้ำได้`, (t) => {
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["superuser"]);
  let calls = 0;
  const busy = (from, to) => { if (++calls === failAt) throw Object.assign(new Error("busy"), { code: "EBUSY" }); renameSync(from, to); };
  assert.throws(() => install(bundles, home, ["superuser"], busy), /busy|EBUSY/);
  assert.equal(readFileSync(join(target, "handoff", "SKILL.md"), "utf8"), "handoff");
  assert.equal(install(bundles, home, ["superuser"]).count, 2);
});
test("skills อยู่คนละไดรฟ์ บอกเหตุผลและของเดิมยังครบ", (t) => {
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["superuser"]);
  const otherDrive = () => { throw Object.assign(new Error("cross-device link"), { code: "EXDEV" }); };
  assert.throws(() => install(bundles, home, ["superuser"], otherDrive), /คนละไดรฟ์/);
  assert.equal(readFileSync(join(target, "handoff", "SKILL.md"), "utf8"), "handoff");
});
test("รอบก่อนหยุดหลังย้ายของเก่าออก ของเก่ายังอยู่และรอบใหม่ได้ของครบ", (t) => {
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["superuser"]);
  const old = join(home, "sqt-marketplace-backup", "earlier");
  mkdirSync(join(home, "sqt-marketplace-backup"), { recursive: true });
  renameSync(target, old);
  assert.equal(install(bundles, home, ["superuser"]).count, 2);
  assert.equal(existsSync(join(old, "handoff", "SKILL.md")), true);
});
test("ย้ายกลับไม่ได้ด้วย ต้องบอกว่าของเดิมอยู่ที่ไหน", (t) => {
  const { bundles, home } = sample(t);
  install(bundles, home, ["superuser"]);
  let calls = 0;
  const stuck = (from, to) => { if (++calls > 1) throw new Error("busy"); renameSync(from, to); };
  assert.throws(() => install(bundles, home, ["superuser"], stuck), /ของเดิมอยู่ครบที่ .*sqt-marketplace-backup/);
});
test("โฟลเดอร์ค้างของสคริปต์รุ่นแรกใน skills ถูกลบเมื่อมีไฟล์เครื่องหมาย", (t) => {
  const { bundles, home, target } = sample(t);
  mkdirSync(`${target}.new`); writeFileSync(join(`${target}.new`, ".made-by-sqt-marketplace"), "");
  install(bundles, home, ["superuser"]);
  assert.equal(existsSync(`${target}.new`), false);
});
test("โฟลเดอร์ชื่อเดียวกันที่ไม่มีไฟล์เครื่องหมายไม่ถูกลบ และบอกผู้ใช้", (t) => {
  const { bundles, home, target } = sample(t);
  const warn = t.mock.method(console, "warn", () => {});
  mkdirSync(`${target}.new`); writeFileSync(join(`${target}.new`, "mine.md"), "mine");
  assert.equal(install(bundles, home, ["superuser"]).count, 2);
  assert.equal(readFileSync(join(`${target}.new`, "mine.md"), "utf8"), "mine");
  assert.match(warn.mock.calls.map((c) => c.arguments[0]).join("\n"), /sqt-marketplace\.new/);
});
test("ลิงก์เสียในโฟลเดอร์เดิมไม่ทำให้รันซ้ำหยุด", (t) => {
  const { bundles, home, target } = sample(t);
  install(bundles, home, ["superuser"]);
  symlinkSync(join(home, "gone"), join(target, "broken"), "junction");
  assert.deepEqual(install(bundles, home, ["superuser"]).kept, ["broken"]);
});
test("หาบ้านของ Hermes ตามระบบ", () => {
  assert.equal(hermesHome({ LOCALAPPDATA: join("x", "Local") }, "win32"), join("x", "Local", "hermes"));
  assert.equal(hermesHome({}, "linux"), join(homedir(), ".hermes"));
  assert.equal(hermesHome({ HERMES_HOME: "~/h" }, "linux"), join(homedir(), "h"));
});
test("จดว่าลง plugin ไหนไว้ และแยกได้ว่ายังไม่ได้ลง", (t) => {
  const { bundles, home } = sample(t);
  assert.equal(installedPlugins(home), null);
  install(bundles, home, ["superuser"]);
  assert.deepEqual(Object.keys(installedPlugins(home)), ["superuser"]);
});
test("ไม่ทับโฟลเดอร์ที่คนอื่นสร้าง", (t) => {
  const { bundles, home, target } = sample(t);
  mkdirSync(target);
  assert.throws(() => install(bundles, home, ["superuser"]), /จึงไม่ทับ/);
});

function liteSample(t) {
  const root = mkdtempSync(join(tmpdir(), "install-hermes-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const put = (rel, text) => { mkdirSync(join(root, rel, ".."), { recursive: true }); writeFileSync(join(root, rel), text); };
  put("dist/hermes/superuser/skills/superuser/SKILL.md", "full");
  put("dist/antigravity/superuser/plugin.json", JSON.stringify({ version: "5.0.0" }));
  put("addons/superuser-lite/skills/fix-bug/SKILL.md", "lite");
  put("addons/superuser-lite/skills/fix-bug/scripts/run.py", "print(1)");
  put("addons/superuser-lite/.claude-plugin/plugin.json", JSON.stringify({ version: "1.0.0" }));
  mkdirSync(join(root, "hermes"));
  return { root, bundles: join(root, "dist", "hermes"), home: join(root, "hermes"), target: join(root, "hermes", "skills", "sqt-marketplace") };
}

test("ชุดเล็กอ่านจาก addons และจดรุ่นแบบเดียวกับชุดเต็ม", (t) => {
  const { bundles, home, target } = liteSample(t);
  assert.equal(install(bundles, home, ["superuser-lite"]).count, 1);
  assert.equal(readFileSync(join(target, "fix-bug", "scripts", "run.py"), "utf8"), "print(1)");
  assert.deepEqual(installedPlugins(home), { "superuser-lite": "1.0.0" });
});
test("การ์ดชุดเล็กได้ที่อยู่เต็มของสคริปต์ และลงซ้ำไม่ถือว่าถูกแก้", (t) => {
  const { bundles, home, target } = liteSample(t);
  writeFileSync(join(bundles, "..", "..", "addons", "superuser-lite", "skills", "fix-bug", "SKILL.md"), "python <skill folder>/scripts/run.py a=1");
  install(bundles, home, ["superuser-lite"]);
  const card = readFileSync(join(target, "fix-bug", "SKILL.md"), "utf8");
  const script = /^python "?(.+?\/run\.py)"? a=1$/.exec(card)[1];
  assert.equal(readFileSync(script, "utf8"), "print(1)");
  assert.deepEqual(install(bundles, home, ["superuser-lite"]).kept, []);
});
test("คำสั่งในการ์ด: Windows ใช้ node.exe · ที่อยู่มีเว้นวรรคใส่เครื่องหมายคำพูด", () => {
  const line = "run node <skill folder>/scripts/calc.mjs a=1";
  assert.equal(adaptCard(line, "C:\\h\\pay", "win32"), "run node.exe C:/h/pay/scripts/calc.mjs a=1");
  assert.equal(adaptCard(line, "C:\\my h\\pay", "win32"), 'run node.exe "C:/my h/pay/scripts/calc.mjs" a=1');
  assert.equal(adaptCard(line, "/h/pay", "linux"), "run node /h/pay/scripts/calc.mjs a=1");
  assert.equal(adaptCard(line, "/home/a(b)&o'c/pay", "linux"), "run node \"/home/a(b)&o'c/pay/scripts/calc.mjs\" a=1");
  assert.equal(adaptCard(line, "/home/$x/pay", "linux"), 'run node "/home/\\$x/pay/scripts/calc.mjs" a=1');
});
test("คำอธิบายเหลือคำที่ผู้ใช้พิมพ์ ไม่เกิน 60 ตัวอักษร", () => {
  const short = (text) => /description: (.*)/.exec(adaptCard("---\nname: a\ndescription: " + text + "\n---\n", "/h"))[1];
  assert.equal(short("Use for pay, เงินเดือนสุทธิ, สลิปเงินเดือน"), "เงินเดือนสุทธิ, สลิปเงินเดือน");
  assert.equal(short("Use for pay"), "Use for pay");
  assert.equal(short("Use for pay, เงินเดือน, " + "ก".repeat(60)), "เงินเดือน");
});
test("การ์ดจริงทุกใบใน addons แปลงแล้วไม่เหลือที่ว่างให้เดา", () => {
  const addons = fileURLToPath(new URL("../../addons/", import.meta.url));
  for (const plugin of readdirSync(addons).filter((name) => name.endsWith("-lite"))) for (const name of readdirSync(join(addons, plugin, "skills"))) {
    const card = adaptCard(readFileSync(join(addons, plugin, "skills", name, "SKILL.md"), "utf8"), "/h/" + name);
    assert.doesNotMatch(card, /<skill folder>/, name);
    const description = /^description: (.+)$/m.exec(card)[1];
    assert.ok(description.length <= 60 && /[ก-๙]/.test(description), name + ": " + description);
  }
});
test("สั่งชุดเล็กปนชุดเต็ม ไม่ลงอะไรเลย", (t) => {
  const { bundles, home, target } = liteSample(t);
  assert.throws(() => install(bundles, home, ["superuser", "superuser-lite"], renameSync, true), /ปนกับชุดเต็มไม่ได้/);
  assert.equal(existsSync(target), false);
});
for (const [first, second] of [["superuser", "superuser-lite"], ["superuser-lite", "superuser"]]) test(`ลง ${second} ทับ ${first} ต้องใส่ --replace`, (t) => {
  const { bundles, home } = liteSample(t);
  install(bundles, home, [first]);
  assert.throws(() => install(bundles, home, [second]), /--profile.*--replace/);
  assert.deepEqual(Object.keys(installedPlugins(home)), [first]);
  install(bundles, home, [second], renameSync, true);
  assert.deepEqual(Object.keys(installedPlugins(home)), [second]);
});
test("รายการของสคริปต์รุ่นแรกถือเป็นชุดเต็ม", (t) => {
  const { bundles, home, target } = liteSample(t);
  install(bundles, home, ["superuser"]);
  writeFileSync(join(target, ".made-by-sqt-marketplace"), "{}");
  assert.throws(() => install(bundles, home, ["superuser-lite"]), /--replace/);
});
test("หา profile จากรากของ Hermes และไม่สร้างให้", (t) => {
  const { home } = liteSample(t);
  const profile = join(home, "profiles", "small_1");
  const at = (name, env) => profileHome(name, env, "linux", home);
  assert.throws(() => at("small_1", { HERMES_HOME: home }), /hermes profile create small_1 --no-skills/);
  assert.equal(existsSync(join(home, "profiles")), false);
  mkdirSync(profile, { recursive: true });
  assert.equal(at("small_1", { HERMES_HOME: home }), profile);
  assert.equal(at("small_1", { HERMES_HOME: profile }), profile); // HERMES_HOME ชี้ profile อยู่แล้ว
  assert.equal(at("default", { HERMES_HOME: profile }), home);
  mkdirSync(join(home, ".hermes", "profiles", "a"), { recursive: true });
  assert.equal(at("a", {}), join(home, ".hermes", "profiles", "a"));
  assert.equal(at("a", { HERMES_HOME: join(home, ".hermes", "sub") }), join(home, ".hermes", "profiles", "a"));
  for (const bad of ["", "..", "../x", "a/b", "a\\b", "A", "--replace"]) assert.throws(() => at(bad, { HERMES_HOME: home }), /ใช้ไม่ได้/);
});
test("คำสั่งจริง: --profile ลงชุดเล็กใน profile · ไม่ใส่ชื่อลงชุดเต็มทุกตัว", (t) => {
  const { home } = liteSample(t);
  const script = fileURLToPath(new URL("./install-hermes.mjs", import.meta.url));
  const env = { ...process.env, HERMES_HOME: home, HOME: home, USERPROFILE: home, LOCALAPPDATA: join(home, "local") };
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { env, encoding: "utf8" });

  const absent = run("--profile", "small", "superuser-lite");
  assert.equal(absent.status, 1);
  assert.match(absent.stderr, /hermes profile create small --no-skills/);
  assert.equal(existsSync(join(home, "profiles")), false);

  const profile = join(home, "profiles", "small");
  mkdirSync(profile, { recursive: true });
  const lite = run("--profile", "small", "superuser-lite", "trading-finance-lite");
  assert.equal(lite.status, 0, lite.stderr);
  assert.deepEqual(Object.keys(installedPlugins(profile)), ["superuser-lite", "trading-finance-lite"]);
  assert.equal(installedPlugins(home), null);

  const full = run();
  assert.equal(full.status, 0, full.stderr);
  assert.deepEqual(Object.keys(installedPlugins(home)).sort(), readdirSync(fileURLToPath(new URL("../../dist/hermes/", import.meta.url))).sort());
  assert.equal(run("--profile", "small").status, 1);
  assert.equal(run("--profile", "small", "--replace").status, 0);
  assert.equal(Object.keys(installedPlugins(profile)).some((name) => name.endsWith("-lite")), false);
});
