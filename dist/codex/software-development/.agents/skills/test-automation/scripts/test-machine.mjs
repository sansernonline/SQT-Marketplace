#!/usr/bin/env node
// Create, use and throw away a Linux test machine on a Windows host, with no person at the screen (../references/test-machines.md)
//   node test-machine.mjs check                                     free RAM and disk, which routes work, machines this script made
//   node test-machine.mjs up <name>-qa [--kind wsl|vm] [--ram 1024] [--disk 10] [--cpus 1]   (ram, disk and cpus: vm only)
//   node test-machine.mjs exec <name>-qa "<shell command>"           prints the output, exits with the command's own code
//   node test-machine.mjs copy <name>-qa <local file> <remote path>
//   node test-machine.mjs reboot <name>-qa                           comes back when the machine is up again
//   node test-machine.mjs snapshot|restore <name>-qa [label]
//   node test-machine.mjs down <name>-qa                             removes the machine and its disk
//   node test-machine.mjs --self-test
// wsl = Ubuntu 24.04 with systemd in its own WSL2 distro (default): light and fast, but every distro shares one kernel, so never for code you do not trust
// vm  = Ubuntu 24.04 cloud image in VirtualBox: its own kernel and boot, but slow when Hyper-V, WSL2 or Docker Desktop is on
// Touches only machines it made: up refuses a name that is already taken, a VM is addressed by the ID given to it here,
// and a distro only while Windows says its disk is in this script's own folder. Other VMs and distros are never changed.
import { spawn, spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { copyFileSync, createReadStream, createWriteStream, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, statfsSync, writeFileSync } from "node:fs";
import { createServer as createSocket } from "node:net";
import { freemem, homedir } from "node:os";
import { join, resolve } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const HOME = process.env.TEST_MACHINES_HOME || join(process.env.LOCALAPPDATA || join(homedir(), ".cache"), "test-machines");
const IMAGES = join(HOME, "images");
const KEEP_FREE_MB = 1024; // left for the host after the machine starts
const RAM_LIMIT_MS = 10 * 60 * 1000;  // how long up waits for other programs to give RAM back
const BOOT_LIMIT_MS = 40 * 60 * 1000; // a VirtualBox guest on top of Hyper-V boots very slowly
const VBOX = ["C:/Program Files/Oracle/VirtualBox/VBoxManage.exe", "/usr/bin/VBoxManage"].find(existsSync) || "VBoxManage";
const UBUNTU = "https://cloud-images.ubuntu.com/noble/current/";
const UBUNTU_FILE = "noble-server-cloudimg-amd64.vmdk";
const UBUNTU_WSL = "https://releases.ubuntu.com/noble/";

const NAME = /^[a-z0-9][a-z0-9-]{0,40}-qa$/;
const folder = (name) => join(HOME, name);
const stateFile = (name) => join(folder(name), "machine.json");
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", windowsHide: true, env: { ...process.env, WSL_UTF8: "1" }, ...options });
  if (result.error) throw new Error(`${command}: ${result.error.message}`);
  return result;
}
function must(command, args) {
  const result = run(command, args);
  if (result.status !== 0) throw new Error(`${command} ${args[0]} ${args[1] ?? ""} failed: ${(result.stderr || result.stdout).trim().slice(0, 600)}`);
  return result.stdout;
}
const works = (command, args) => { try { return run(command, args).status === 0; } catch { return false; } };

function checkName(name) {
  if (!NAME.test(name ?? "")) throw new Error(`name must be lowercase, digits or - and end in -qa, such as shop-ubuntu-qa (got "${name ?? ""}")`);
  return name;
}
function machine(name) {
  checkName(name);
  if (!existsSync(stateFile(name))) throw new Error(`"${name}" was not made by this script, so it is left alone · see: test-machine.mjs check`);
  return JSON.parse(readFileSync(stateFile(name), "utf8"));
}
// Written in one step, so a stop halfway never leaves a broken state file
function saveMachine(m) {
  writeFileSync(`${stateFile(m.name)}.partial`, JSON.stringify(m));
  renameSync(`${stateFile(m.name)}.partial`, stateFile(m.name));
}
// Windows keeps the disk folder of every distro in the registry
export function distroFolder(registry, name) {
  const block = registry.split(/^HKEY/m).find((part) => part.match(/DistributionName\s+REG_SZ\s+(.*)/)?.[1].trim().toLowerCase() === name.toLowerCase());
  return block?.match(/BasePath\s+REG_SZ\s+(.*)/)?.[1].trim().replace("\\\\?\\", "") ?? "";
}
const samePath = (a, b) => resolve(a).toLowerCase() === resolve(b).toLowerCase();
function ownsDistro(name) {
  const at = distroFolder(run("reg.exe", ["query", "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Lxss", "/s"]).stdout, name);
  return at !== "" && samePath(at, join(folder(name), "disk"));
}
function usable(name) {
  const m = machine(name);
  if (m.kind === "wsl" && !ownsDistro(name)) throw new Error(`the distro "${name}" is missing or was not made by this script · to get a snapshot back: restore ${name} <label> · to clear everything, snapshots too: down ${name}`);
  return m;
}
const vmListed = (id) => must(VBOX, ["list", "vms"]).includes(`{${id}}`);
export function parseDistros(status, text) {
  if (status === 0) return text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (/no installed distributions|DEFAULT_DISTRO_NOT_FOUND/i.test(text)) return [];
  throw new Error(`wsl.exe --list failed: ${text.trim().slice(0, 300)}`);
}
function distros() {
  const result = run("wsl.exe", ["--list", "--quiet"]);
  return parseDistros(result.status, result.stdout + result.stderr);
}
export const hasName = (names, name) => names.some((other) => other.toLowerCase() === name.toLowerCase());
const vmNames = () => [...must(VBOX, ["list", "vms"]).matchAll(/^"(.*)" \{/gm)].map((match) => match[1]);
const made = () => (existsSync(HOME) ? readdirSync(HOME).filter((name) => existsSync(stateFile(name))) : []);

export function ramProblem(freeMb, wantedMb) {
  if (freeMb >= wantedMb + KEEP_FREE_MB) return "";
  return `only ${Math.round(freeMb)} MB of RAM is free and this machine needs ${wantedMb} MB plus ${KEEP_FREE_MB} MB for the host`;
}
async function waitForRam(wantedMb) {
  const limit = Date.now() + RAM_LIMIT_MS;
  let problem = ramProblem(freemem() / 1048576, wantedMb);
  if (problem) console.log(`waiting: ${problem}`);
  while (problem) {
    if (Date.now() > limit) throw new Error(`${problem} · nothing was created; try again later, or use a smaller --ram or --kind wsl`);
    await sleep(10000);
    problem = ramProblem(freemem() / 1048576, wantedMb);
  }
}
export function expectedHash(list, file) {
  const line = list.split("\n").find((l) => l.trim().replace("*", "").endsWith(` ${file}`));
  return line ? line.trim().split(/\s+/)[0] : "";
}

async function sha256(path) {
  const hash = createHash("sha256");
  await pipeline(createReadStream(path), hash);
  return hash.digest("hex");
}
async function fetchText(url) {
  const answer = await fetch(url);
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
  return answer.text();
}
// Downloads once, then reuses the file while its hash still matches the publisher's list
async function image(url, file, hash) {
  if (!hash) throw new Error(`no published hash found for ${file}, so it is not used`);
  const path = join(IMAGES, file);
  if (existsSync(path) && (await sha256(path)) === hash) return path;
  mkdirSync(IMAGES, { recursive: true });
  const partial = `${path}.partial`;
  for (let attempt = 1; ; attempt++) {
    console.log(`downloading ${file}`);
    try {
      const answer = await fetch(url + file);
      if (!answer.ok) throw new Error(`the server answered ${answer.status}`);
      await pipeline(Readable.fromWeb(answer.body), createWriteStream(partial));
      break;
    } catch (error) {
      if (attempt === 3) throw new Error(`could not download ${url + file} after 3 tries: ${error.message}`);
      await sleep(5000);
    }
  }
  if ((await sha256(partial)) !== hash) { rmSync(partial); throw new Error(`${file}: the downloaded file does not match the published hash`); }
  renameSync(partial, path);
  return path;
}

const freePort = () => new Promise((done, fail) => {
  const socket = createSocket().once("error", fail);
  socket.listen(0, "127.0.0.1", () => { const { port } = socket.address(); socket.close(() => done(port)); });
});

export const userData = (publicKey) => `#cloud-config
ssh_pwauth: false
users:
  - name: qa
    shell: /bin/bash
    sudo: "ALL=(ALL) NOPASSWD:ALL"
    ssh_authorized_keys:
      - ${publicKey}
`;
// The smallest CD image (ISO 9660) that Linux mounts: one folder holding a few files of up to 2 KB each
export function seedCd(files) {
  const BLOCK = 2048, FIRST_FILE = 21, names = Object.keys(files);
  const cd = Buffer.alloc(BLOCK * (FIRST_FILE + names.length));
  const both32 = (buffer, value, at) => { buffer.writeUInt32LE(value, at); buffer.writeUInt32BE(value, at + 4); };
  const both16 = (buffer, value, at) => { buffer.writeUInt16LE(value, at); buffer.writeUInt16BE(value, at + 2); };
  const entry = (name, block, size, isFolder) => {
    const record = Buffer.alloc(33 + name.length + (name.length % 2 ? 0 : 1));
    record[0] = record.length;
    both32(record, block, 2);
    both32(record, size, 10);
    record[25] = isFolder ? 2 : 0;
    both16(record, 1, 28);
    record[32] = name.length;
    record.write(name, 33, "latin1");
    return record;
  };
  const volume = cd.subarray(16 * BLOCK, 17 * BLOCK);
  volume.write("\x01CD001\x01", 0, "latin1");
  volume.fill(" ", 8, 72);
  volume.write("cidata", 40); // the label cloud-init looks for
  both32(volume, cd.length / BLOCK, 80);
  both16(volume, 1, 120);
  both16(volume, 1, 124);
  both16(volume, BLOCK, 128);
  both32(volume, 10, 132);
  volume.writeUInt32LE(18, 140);
  volume.writeUInt32BE(19, 148);
  entry("\0", 20, BLOCK, true).copy(volume, 156);
  volume.fill(" ", 190, 813);
  volume[881] = 1;
  cd.write("\xffCD001\x01", 17 * BLOCK, "latin1");
  cd.set([1, 0, 20, 0, 0, 0, 1, 0, 0, 0], 18 * BLOCK);
  cd.set([1, 0, 0, 0, 0, 20, 0, 1, 0, 0], 19 * BLOCK);
  const entries = [entry("\0", 20, BLOCK, true), entry("\x01", 20, BLOCK, true)];
  names.forEach((name, i) => {
    const body = Buffer.from(files[name]);
    if (body.length > BLOCK) throw new Error(`${name} is over 2 KB`);
    body.copy(cd, (FIRST_FILE + i) * BLOCK);
    entries.push(entry(`${name}.;1`, FIRST_FILE + i, body.length, false));
  });
  Buffer.concat(entries).copy(cd, 20 * BLOCK);
  return cd;
}
const sshOptions = (m) => ["-i", join(folder(m.name), "key"), "-o", "BatchMode=yes", "-o", "ConnectTimeout=5", "-o", "StrictHostKeyChecking=no", "-o", `UserKnownHostsFile="${join(folder(m.name), "known_hosts").replaceAll("\\", "/")}"`, "-o", "LogLevel=ERROR"];
const ssh = (m, command, options) => run("ssh", [...sshOptions(m), "-p", String(m.port), "qa@127.0.0.1", command], options);

async function waitForSsh(m) {
  const limit = Date.now() + BOOT_LIMIT_MS, log = join(folder(m.name), "console.log");
  while (Date.now() < limit) {
    if (ssh(m, "true").status === 0) return;
    if (existsSync(log) && readFileSync(log, "utf8").includes("Kernel panic")) throw new Error(`the guest crashed while starting · boot log: ${log} · try --cpus 1, or --kind wsl when its own kernel is not needed`);
    await sleep(5000);
  }
  throw new Error(`no SSH after ${BOOT_LIMIT_MS / 60000} minutes · boot log: ${log}`);
}

async function upVm({ name, ram, disk, cpus }) {
  const base = await image(UBUNTU, UBUNTU_FILE, expectedHash(await fetchText(`${UBUNTU}SHA256SUMS`), UBUNTU_FILE));
  const home = folder(name), drive = join(home, "disk.vdi");
  const m = { name, kind: "vm", id: randomUUID(), port: await freePort() };
  mkdirSync(home);
  saveMachine(m);
  must("ssh-keygen", ["-q", "-t", "ed25519", "-N", "", "-C", name, "-f", join(home, "key")]);

  // cloud-init reads its settings from this small CD, so the guest never needs to reach this computer
  const seed = join(home, "seed.iso");
  writeFileSync(seed, seedCd({ "META-DATA": `instance-id: ${m.id}\nlocal-hostname: ${name}\n`, "USER-DATA": userData(readFileSync(join(home, "key.pub"), "utf8").trim()) }));

  must(VBOX, ["createvm", "--name", name, "--uuid", m.id, "--ostype", "Ubuntu_64", "--basefolder", home, "--register"]);
  // VirtualBox writes an ID into any image it opens, which would spoil the checked download, so it gets a copy
  const source = join(home, "source.vmdk");
  copyFileSync(base, source);
  must(VBOX, ["clonemedium", "disk", source, drive, "--format", "VDI"]);
  must(VBOX, ["closemedium", "disk", source, "--delete"]);
  must(VBOX, ["modifymedium", "disk", drive, "--resize", String(disk * 1024)]);
  must(VBOX, ["modifyvm", m.id, "--memory", String(ram), "--cpus", String(cpus), "--graphicscontroller", "vmsvga", "--audio-enabled", "off",
    "--nic1", "nat", "--nat-localhostreachable1", "off", "--natpf1", `ssh,tcp,127.0.0.1,${m.port},,22`,
    "--uart1", "0x3F8", "4", "--uartmode1", "file", join(home, "console.log")]);
  must(VBOX, ["storagectl", m.id, "--name", "sata", "--add", "sata", "--portcount", "2"]);
  must(VBOX, ["storageattach", m.id, "--storagectl", "sata", "--port", "0", "--device", "0", "--type", "hdd", "--medium", drive]);
  must(VBOX, ["storageattach", m.id, "--storagectl", "sata", "--port", "1", "--device", "0", "--type", "dvddrive", "--medium", seed]);
  must(VBOX, ["startvm", m.id, "--type", "headless"]);
  await waitForSsh(m);
}

const wsl = (name, script, args = [], options) => run("wsl.exe", ["-d", name, "--exec", "sh", "-c", script, "sh", ...args], options);
// WSL stops a distro soon after its last command, so one quiet process keeps it, and its services, running
async function startWsl(name) {
  spawn("wsl.exe", ["-d", name, "--exec", "sleep", "infinity"], { detached: true, stdio: "ignore", windowsHide: true }).unref();
  for (let i = 0; i < 60; i++) {
    if (/running|degraded/.test(wsl(name, "systemctl is-system-running").stdout)) return;
    await sleep(1000);
  }
  throw new Error("systemd did not finish starting within a minute");
}
const importWsl = (name, source, ...options) => must("wsl.exe", ["--import", name, join(folder(name), "disk"), source, ...options]);

async function upWsl({ name }) {
  const list = await fetchText(`${UBUNTU_WSL}SHA256SUMS`);
  const file = list.match(/ubuntu-[\d.]+-wsl-amd64\.wsl/g)?.at(-1); // the newest is listed last
  if (!file) throw new Error("no Ubuntu WSL image in the publisher's list");
  const root = await image(UBUNTU_WSL, file, expectedHash(list, file));
  mkdirSync(folder(name));
  saveMachine({ name, kind: "wsl" });
  importWsl(name, root, "--version", "2");
  // Windows drives and programs stay out of the test machine
  if (wsl(name, "printf '[boot]\\nsystemd=true\\n[automount]\\nenabled=false\\n[interop]\\nenabled=false\\nappendWindowsPath=false\\n' > /etc/wsl.conf").status !== 0) throw new Error("could not write /etc/wsl.conf");
  must("wsl.exe", ["--terminate", name]);
  await startWsl(name);
}

async function up(name, options) {
  checkName(name);
  if (existsSync(folder(name))) throw new Error(`"${name}" already exists · run down first, or pick another name`);
  if (hasName(options.kind === "wsl" ? distros() : vmNames(), name)) throw new Error(`"${name}" belongs to a machine this script did not make · pick another name`);
  await waitForRam(options.kind === "wsl" ? 512 : options.ram);
  const started = Date.now();
  try { await (options.kind === "wsl" ? upWsl : upVm)({ name, ...options }); }
  catch (error) { if (existsSync(stateFile(name))) console.error(`up failed; the machine stays for a look · remove it with: down ${name}`); throw error; }
  console.log(`${name} is ready after ${Math.round((Date.now() - started) / 1000)} s`);
}

function exec(name, command) {
  const m = usable(name);
  if (!command) throw new Error('exec needs a command, such as: exec shop-ubuntu-qa "uname -a"');
  const show = { stdio: ["ignore", "inherit", "inherit"] };
  return (m.kind === "wsl" ? wsl(name, command, [], show) : ssh(m, command, show)).status ?? 1;
}

export const quoted = (text) => `'${text.replaceAll("'", "'\\''")}'`;
function copy(name, from, to) {
  const m = usable(name);
  if (!from || !to) throw new Error("copy needs a local file and a remote path");
  const input = { input: readFileSync(resolve(from)) };
  const result = m.kind === "wsl" ? wsl(name, 'cat > "$1"', [to], input) : ssh(m, `cat > ${quoted(to)}`, input);
  if (result.status !== 0) throw new Error(result.stderr);
}

const isRunning = (id) => must(VBOX, ["list", "runningvms"]).includes(`{${id}}`);
async function powerOff(id) {
  if (isRunning(id)) must(VBOX, ["controlvm", id, "poweroff"]);
  for (let i = 0; i < 20 && isRunning(id); i++) await sleep(500);
  await sleep(1500); // VirtualBox holds its lock a moment after the machine stops
}
const bootId = (m) => ssh(m, "cat /proc/sys/kernel/random/boot_id").stdout.trim();
async function reboot(name) {
  const m = usable(name);
  if (m.kind === "wsl") { must("wsl.exe", ["--terminate", name]); return startWsl(name); }
  const before = bootId(m);
  if (!before) throw new Error(`${name} does not answer, so it cannot be restarted from inside`);
  ssh(m, "sudo systemctl reboot");
  const limit = Date.now() + BOOT_LIMIT_MS;
  while (Date.now() < limit) {
    await sleep(5000);
    const now = bootId(m);
    if (now && now !== before) return;
  }
  throw new Error("the machine did not come back after the reboot");
}

const LABEL = /^[a-z0-9][a-z0-9-]{0,39}$/;
const savedCopy = (name, label) => join(folder(name), `snapshot-${label}.tar`);
const vmSnapshots = (id) => [...run(VBOX, ["snapshot", id, "list", "--machinereadable"]).stdout.matchAll(/^SnapshotName[^=]*="(.*)"/gm)].map((match) => match[1]);
async function snapshot(name, label) {
  const m = usable(name);
  if (!LABEL.test(label)) throw new Error("a snapshot label is lowercase letters, digits or -, and starts with a letter or digit");
  if (m.kind === "vm" ? vmSnapshots(m.id).includes(label) : existsSync(savedCopy(name, label))) throw new Error(`snapshot "${label}" already exists`);
  if (m.kind === "vm") return must(VBOX, ["snapshot", m.id, "take", label]);
  must("wsl.exe", ["--terminate", name]);
  const partial = `${savedCopy(name, label)}.partial`;
  try {
    must("wsl.exe", ["--export", name, partial]);
    renameSync(partial, savedCopy(name, label));
  } finally { rmSync(partial, { force: true }); await startWsl(name); }
}
function unregisterWsl(name) {
  if (ownsDistro(name)) { must("wsl.exe", ["--unregister", name]); return; }
  // The disk is here and the name is in use, but Windows does not confirm they belong together: stop before anything is deleted
  if (existsSync(join(folder(name), "disk", "ext4.vhdx")) && hasName(distros(), name)) throw new Error(`could not confirm that the distro "${name}" is the one in ${folder(name)}, so nothing was removed · look at: wsl --list --verbose`);
}
async function restore(name, label) {
  const m = machine(name);
  if (!LABEL.test(label)) throw new Error("a snapshot label is lowercase letters, digits or -, and starts with a letter or digit");
  if (m.kind === "vm") {
    if (!vmSnapshots(m.id).includes(label)) throw new Error(`no snapshot "${label}" of ${name}`);
    await powerOff(m.id);
    must(VBOX, ["snapshot", m.id, "restore", label]);
    must(VBOX, ["startvm", m.id, "--type", "headless"]);
    return waitForSsh(m);
  }
  if (!existsSync(savedCopy(name, label))) throw new Error(`no snapshot "${label}" of ${name}`);
  unregisterWsl(name);
  importWsl(name, savedCopy(name, label), "--version", "2");
  await startWsl(name);
}

async function down(name) {
  if (NAME.test(name ?? "") && existsSync(folder(name)) && !existsSync(stateFile(name))) throw new Error(`up stopped before "${name}" was created · delete this folder by hand: ${folder(name)}`);
  const m = machine(name);
  if (m.kind === "wsl") unregisterWsl(name);
  else {
    if (vmListed(m.id)) { await powerOff(m.id); must(VBOX, ["unregistervm", m.id, "--delete"]); }
    for (const file of ["disk.vdi", "source.vmdk"]) works(VBOX, ["closemedium", "disk", join(folder(name), file)]); // still known to VirtualBox when up stopped halfway
    works(VBOX, ["closemedium", "dvd", join(folder(name), "seed.iso")]);
  }
  rmSync(folder(name), { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 });
  console.log(`${name} removed`);
}

function check() {
  mkdirSync(HOME, { recursive: true });
  const disk = statfsSync(HOME);
  console.log(`free RAM ${Math.round(freemem() / 1048576)} MB · free disk ${Math.round((disk.bavail * disk.bsize) / 1073741824)} GB`);
  console.log(`vm  (VirtualBox): ${works(VBOX, ["--version"]) ? "ready" : "not installed"}`);
  console.log(`wsl (WSL2): ${works("wsl.exe", ["--version"]) ? "ready" : "not installed"}`);
  console.log(`made here: ${made().join(" · ") || "none"} · ${HOME}`);
}

function selfTest() {
  const throws = (action) => { try { action(); return false; } catch { return true; } };
  const tests = {
    "a good name passes": checkName("shop-ubuntu-qa") === "shop-ubuntu-qa",
    "a name without -qa is refused": throws(() => checkName("amem-ubuntu")),
    "a path is refused": throws(() => checkName("../x-qa")),
    "a machine made elsewhere is refused": throws(() => machine("nobody-made-this-qa")),
    "enough RAM passes": ramProblem(3000, 1024) === "",
    "too little RAM is refused": ramProblem(1500, 1024).includes("1500 MB"),
    "hash is found with and without a star": expectedHash("aa *x.img\nbb  y.img", "x.img") === "aa" && expectedHash("aa *x.img\nbb  y.img", "y.img") === "bb",
    "a missing hash is empty": expectedHash("aa *x.img", "z.img") === "",
    "a taken name is seen in any case": hasName(["Shop-Ubuntu-QA"], "shop-ubuntu-qa") && !hasName(["shop-ubuntu-qa-2"], "shop-ubuntu-qa"),
    "distros are read line by line": parseDistros(0, "docker-desktop\r\nx-qa\r\n").join() === "docker-desktop,x-qa",
    "no distro at all is an empty list": parseDistros(1, "Error code: Wsl/WSL_E_DEFAULT_DISTRO_NOT_FOUND").length === 0,
    "a broken WSL stops the script": throws(() => parseDistros(1, "access denied")),
    "the disk folder of a distro is found": distroFolder("HKEY_X\\{1}\r\n    DistributionName    REG_SZ    docker-desktop\r\n    BasePath    REG_SZ    C:\\d\r\n\r\nHKEY_X\\{2}\r\n    BasePath    REG_SZ    \\\\?\\C:\\x y\\disk\r\n    DistributionName    REG_SZ    x-qa\r\n", "x-qa") === "C:\\x y\\disk",
    "a distro that is not there has no folder": distroFolder("", "x-qa") === "",
    "odd options are refused": [["--constructor", "5"], ["--cpus", "1.5"], ["--ram", "Infinity"], ["ram", "1024"], ["--kind", "wsl", "--ram", "4096"]].every((args) => throws(() => readOptions(args))),
    "a remote path is quoted": quoted("/tmp/a'b") === "'/tmp/a'\\''b'",
    "the settings CD has its label and its file": seedCd({ "USER-DATA": "hello" }).toString("latin1", 32808, 32814) === "cidata" && seedCd({ "USER-DATA": "hello" }).toString("latin1", 21 * 2048, 21 * 2048 + 5) === "hello",
    "password login is off": userData("ssh-ed25519 K").includes("ssh_pwauth: false"),
  };
  const failed = Object.keys(tests).filter((name) => !tests[name]);
  console.log(failed.length ? `FAIL\n${failed.join("\n")}` : `self-test ${Object.keys(tests).length}/${Object.keys(tests).length} passed`);
  return failed.length ? 1 : 0;
}

function readOptions(args) {
  const options = { kind: "wsl", ram: 1024, disk: 10, cpus: 1 };
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].slice(2);
    if (!args[i].startsWith("--") || !Object.hasOwn(options, key) || args[i + 1] === undefined) throw new Error(`unknown or empty option: ${args[i]}`);
    options[key] = key === "kind" ? args[i + 1] : Number(args[i + 1]);
  }
  if (options.kind === "wsl" && args.some((arg) => ["--ram", "--disk", "--cpus"].includes(arg))) throw new Error("--ram, --disk and --cpus work only with --kind vm");
  if (!["vm", "wsl"].includes(options.kind) || ![options.ram, options.disk, options.cpus].every(Number.isInteger) || options.ram < 512 || options.disk < 4 || options.cpus < 1) throw new Error("--kind is vm or wsl · whole numbers: --ram at least 512 · --disk at least 4 · --cpus at least 1");
  return options;
}

async function main([action, name, ...rest]) {
  if (action === "--self-test") return selfTest();
  if (action === "check") return check();
  if (action === "up") return up(name, readOptions(rest));
  if (action === "exec") return exec(name, rest.join(" "));
  if (action === "copy") return copy(name, ...rest);
  if (action === "reboot") { await reboot(name); return console.log("up again"); }
  if (action === "snapshot") { await snapshot(name, rest[0] ?? "clean"); return console.log("snapshot taken"); }
  if (action === "restore") { await restore(name, rest[0] ?? "clean"); return console.log("restored and running"); }
  if (action === "down") return down(name);
  console.log("usage: test-machine.mjs check | up | exec | copy | reboot | snapshot | restore | down | --self-test  (see the top of this file)");
  return 1;
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  main(process.argv.slice(2)).then((code) => { process.exitCode = code ?? 0; }, (error) => { console.error(error.message); process.exitCode = 1; });
}
